"use client";

import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  APPLICATION_PAGE_DATA,
  GENERIC_SECTIONS,
  HOME_PAGE_SECTIONS,
  HOW_IT_WORKS_PAGE_DATA,
  WOVEN_UNGENERIC_SECTIONS,
} from "../../../../../config/CMScofig";
import CustomButton from "../../../../../shared/components/CustomButton";
import { CustomInput } from "../../../../../shared/components/CustomInput";
import SingleImageUploader from "../../../../../shared/components/SingleImageUploader";
import { api } from "@/src/lib/api";

const formatLabel = (value) =>
  value
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (letter) => letter.toUpperCase());

const createBlankValue = (value) => {
  if (Array.isArray(value)) return value.map(createBlankValue);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [
        key,
        createBlankValue(nestedValue),
      ]),
    );
  }
  return typeof value === "string" ? "" : value;
};

const mergeWithDefaults = (defaults, value) => {
  if (Array.isArray(defaults) && Array.isArray(value)) {
    return value.map((item, index) =>
      mergeWithDefaults(defaults[index] ?? defaults[0], item),
    );
  }

  if (
    defaults &&
    typeof defaults === "object" &&
    value &&
    typeof value === "object"
  ) {
    return Object.fromEntries(
      [...new Set([...Object.keys(defaults), ...Object.keys(value)])].map(
        (key) => [
          key,
          key in value
            ? mergeWithDefaults(defaults[key], value[key])
            : defaults[key],
        ],
      ),
    );
  }
  return value ?? defaults;
};

const createInitialSectionData = (sections) =>
  Object.fromEntries(
    sections.map((section) => [
      section.type,
      createBlankValue(section.defaultData),
    ]),
  );

const setValueAtPath = (currentValue, path, nextValue) => {
  const [key, ...remainingPath] = path;
  const updatedValue = Array.isArray(currentValue)
    ? [...currentValue]
    : { ...currentValue };

  updatedValue[key] = remainingPath.length
    ? setValueAtPath(currentValue[key], remainingPath, nextValue)
    : nextValue;

  return updatedValue;
};

const appendFilesToFormData = (value, path, formData) => {
  if (typeof File !== "undefined" && value instanceof File) {
    const fieldName = path.reduce(
      (name, part, index) => (index === 0 ? String(part) : `${name}[${part}]`),
      "",
    );
    formData.append(fieldName, value);
    return null;
  }

  if (Array.isArray(value)) {
    return value.map((item, index) =>
      appendFilesToFormData(item, [...path, index], formData),
    );
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [
        key,
        appendFilesToFormData(nestedValue, [...path, key], formData),
      ]),
    );
  }

  return value;
};

export default function PageDetails() {
  const { slug } = useParams();
  const pageSlug = slug;

  const sections = useMemo(() => {
    if (pageSlug === "home-page") {
      return HOME_PAGE_SECTIONS;
    }
    if (pageSlug === "how-it-works") {
      return HOW_IT_WORKS_PAGE_DATA;
    }

    if (pageSlug === "application") {
      return APPLICATION_PAGE_DATA;
    }

    if (pageSlug === "woven") {
      return GENERIC_SECTIONS.concat(WOVEN_UNGENERIC_SECTIONS);
    }

    return GENERIC_SECTIONS;
  }, [pageSlug]);

  const [sectionData, setSectionData] = useState(() =>
    createInitialSectionData(sections),
  );
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [submittingSections, setSubmittingSections] = useState({});

  useEffect(() => {
    if (!pageSlug) return;

    let isCurrentPage = true;

    const fetchPageSections = async () => {
      setIsLoading(true);
      setLoadError("");

      try {
        const response = await api.get(`/api/v1/cms/${pageSlug}`);

        const responseData = response?.data;
        const responseSections = responseData;
        const sectionsData = Object.fromEntries(
          responseSections.map((section) => {
            return [section.sectionType, section.data];
          }),
        );

        const nextSectionData = Object.fromEntries(
          sections.map((section) => [
            section.type,
            mergeWithDefaults(section.defaultData, sectionsData[section.type]),
          ]),
        );

        if (isCurrentPage) {
          setSectionData(nextSectionData);
        }
      } catch (error) {
        console.error("Error fetching CMS page sections:", error);
        if (isCurrentPage) {
          setLoadError(error.message || "Unable to load page sections");
        }
      } finally {
        if (isCurrentPage) {
          setIsLoading(false);
        }
      }
    };

    fetchPageSections();

    return () => {
      isCurrentPage = false;
    };
  }, [pageSlug, reloadKey]);

  const updateSectionField = (sectionType, path, value) => {
    setSectionData((current) => ({
      ...current,
      [sectionType]: setValueAtPath(current[sectionType], path, value),
    }));
  };

  const handleSectionSubmit = async (event, section) => {
    event.preventDefault();

    if (!pageSlug) {
      toast.error("Page slug is missing");
      return;
    }

    const formData = new FormData();
    const data = appendFilesToFormData(sectionData[section.type], [], formData);
    formData.append("data", JSON.stringify(data));
    setSubmittingSections((current) => ({
      ...current,
      [section.type]: true,
    }));

    try {
      const token = localStorage.getItem("authToken");
      const backendUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";
      const response = await fetch(
        `${backendUrl.replace(/\/$/, "")}/api/v1/admin/cms/${encodeURIComponent(
          pageSlug,
        )}/${encodeURIComponent(section.type)}`,
        {
          method: "PUT",
          body: formData,
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        },
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.message || `Request failed with status ${response.status}`,
        );
      }

      toast.success(`${section.label} saved successfully`);
    } catch (error) {
      console.error(`Error saving ${section.label}:`, error);
      toast.error(error.message || `Unable to save ${section.label}`);
    } finally {
      setSubmittingSections((current) => ({
        ...current,
        [section.type]: false,
      }));
    }
  };

  const renderField = (sectionType, path, fieldName, value, keyPrefix) => {
    const fieldId = `${keyPrefix}-${fieldName}`;

    if (fieldName === "image") {
      const imageValue =
        typeof value === "string" ||
        (typeof File !== "undefined" && value instanceof File)
          ? value
          : (value?.url ?? value?.path ?? "");

      return (
        <SingleImageUploader
          key={fieldId}
          label={formatLabel(fieldName)}
          value={imageValue}
          onChange={(image) => updateSectionField(sectionType, path, image)}
        />
      );
    }

    if (Array.isArray(value)) {
      const defaultArray = path.reduce(
        (current, key) => current?.[key],
        sections.find(({ type }) => type === sectionType)?.defaultData,
      );
      const template = value[0] ?? defaultArray?.[0] ?? "";

      return (
        <div
          key={fieldId}
          className="space-y-3"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-medium text-zinc-700">
              {formatLabel(fieldName)}
            </h3>
            <button
              type="button"
              onClick={() =>
                updateSectionField(sectionType, path, [
                  ...value,
                  createBlankValue(template),
                ])
              }
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
            >
              <span aria-hidden="true">+</span>
              Add item
            </button>
          </div>
          {value.map((item, index) => {
            const itemPath = [...path, index];
            const itemKey = `${fieldId}-${index}`;

            return (
              <div
                key={itemKey}
                className="space-y-4 rounded-md border border-zinc-200 p-4"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-zinc-600">
                    Item {index + 1}
                  </h4>
                  <button
                    type="button"
                    aria-label={`Delete ${formatLabel(fieldName)} item ${index + 1}`}
                    onClick={() =>
                      updateSectionField(
                        sectionType,
                        path,
                        value.filter((_, itemIndex) => itemIndex !== index),
                      )
                    }
                    className="text-sm font-medium text-red-600 hover:text-red-700"
                  >
                    Delete
                  </button>
                </div>
                {item && typeof item === "object" && !Array.isArray(item)
                  ? Object.entries(item).map(([childName, childValue]) =>
                      renderField(
                        sectionType,
                        [...itemPath, childName],
                        childName,
                        childValue,
                        itemKey,
                      ),
                    )
                  : renderField(
                      sectionType,
                      itemPath,
                      fieldName,
                      item,
                      itemKey,
                    )}
              </div>
            );
          })}
        </div>
      );
    }

    if (value && typeof value === "object") {
      return (
        <div
          key={fieldId}
          className="space-y-4"
        >
          {Object.entries(value).map(([childName, childValue]) =>
            renderField(
              sectionType,
              [...path, childName],
              childName,
              childValue,
              fieldId,
            ),
          )}
        </div>
      );
    }

    if (fieldName === "shortDescription") {
      return (
        <div
          key={fieldId}
          className="flex flex-col gap-1.5"
        >
          <label
            htmlFor={fieldId}
            className="text-sm font-medium text-zinc-700"
          >
            {formatLabel(fieldName)}
          </label>
          <textarea
            id={fieldId}
            name={fieldName}
            value={value ?? ""}
            onChange={(event) =>
              updateSectionField(sectionType, path, event.target.value)
            }
            rows={4}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-base text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-50"
          />
        </div>
      );
    }

    return (
      <CustomInput
        key={fieldId}
        id={fieldId}
        name={fieldName}
        label={formatLabel(fieldName)}
        value={value ?? ""}
        onChange={(event) =>
          updateSectionField(sectionType, path, event.target.value)
        }
      />
    );
  };

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <header>
        <h1 className="text-2xl font-semibold text-zinc-900">Page Details</h1>
        <p className="mt-1 text-sm text-zinc-500">/{pageSlug}</p>
      </header>

      {isLoading ? (
        <p className="text-sm text-zinc-500">Loading page sections...</p>
      ) : loadError ? (
        <div className="space-y-3 rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-700">{loadError}</p>
          <button
            type="button"
            onClick={() => setReloadKey((current) => current + 1)}
            className="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      ) : (
        sections.map((section) => (
          <form
            key={section.type}
            onSubmit={(event) => handleSectionSubmit(event, section)}
            className="space-y-5 rounded-lg border border-zinc-200 bg-white p-6"
          >
            <h2 className="text-lg font-semibold text-zinc-900">
              {section.label}
            </h2>

            {Object.entries(sectionData[section.type]).map(
              ([fieldName, value]) =>
                renderField(
                  section.type,
                  [fieldName],
                  fieldName,
                  value,
                  section.type,
                ),
            )}

            <div className="flex justify-end border-t border-zinc-200 pt-4">
              <CustomButton
                type="submit"
                loading={Boolean(submittingSections[section.type])}
              >
                Save Section
              </CustomButton>
            </div>
          </form>
        ))
      )}
    </main>
  );
}
