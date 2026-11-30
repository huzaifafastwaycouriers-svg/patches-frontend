"use client";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/src/lib/api";

const INITIAL_DATA = {
  title: "FAQ",
  description: "",
  contactUsDesc: "",
  faqs: [
    {
      q: "What makes LOURICH PROFESSIONAL different from other hair care brands?",
      a: "LOURICH PROFESSIONAL focuses on salon-grade ingredients and formulations designed for professional results.",
    },
  ],
};

export default function page() {
  const [form, setForm] = useState(INITIAL_DATA);
  const [loading, setLoading] = useState(false);

  const getPageContent = async () => {
    setLoading(true);
    try {
      const response = await api.get("/api/v1/cms/partner/page/faq");
      if (response && response.success && response.data && response.data.faq) {
        setForm(response.data.faq);
      }
    } catch (error) {
      // keep initial data if fetch fails
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPageContent();
  }, []);

  const updateField = (key, value) => setForm((s) => ({ ...s, [key]: value }));

  const updateFaq = (index, key, value) =>
    setForm((s) => {
      const faqs = [...s.faqs];
      faqs[index] = { ...faqs[index], [key]: value };
      return { ...s, faqs };
    });

  const addFaq = () =>
    setForm((s) => ({ ...s, faqs: [...s.faqs, { q: "", a: "" }] }));

  const removeFaq = (index) =>
    setForm((s) => ({ ...s, faqs: s.faqs.filter((_, i) => i !== index) }));

  const save = async () => {
    setLoading(true);
    try {
      const response = await api.patch("/api/v1/cms/page/update/faq", form);
      if (response && response.success) {
        toast.success("FAQ saved");
      } else {
        toast.error(response.error || "Failed to save FAQ");
      }
    } catch (error) {
      toast.error("Failed to save FAQ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">CMS - FAQ</h1>

      <div className="mb-6">
        <label className="block font-medium mb-1">Title</label>
        <input
          className="w-full border rounded px-2 py-1"
          value={form.title}
          onChange={(e) => updateField("title", e.target.value)}
        />
      </div>

      <div className="mb-6">
        <label className="block font-medium mb-1">Description</label>
        <textarea
          className="w-full border rounded px-2 py-1"
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
        />
      </div>

      <div className="mb-6">
        <label className="block font-medium mb-1">Contact Us Description</label>
        <textarea
          className="w-full border rounded px-2 py-1"
          value={form.contactUsDesc}
          onChange={(e) => updateField("contactUsDesc", e.target.value)}
        />
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold">FAQs</h2>
          <button
            className="bg-blue-600 text-white px-3 py-1 rounded"
            onClick={addFaq}
            type="button"
          >
            Add FAQ
          </button>
        </div>

        {form.faqs.map((item, idx) => (
          <div
            key={idx}
            className="mb-4 border p-3 rounded"
          >
            <div className="mb-2">
              <label className="block text-sm font-medium mb-1">Question</label>
              <input
                className="w-full border rounded px-2 py-1"
                value={item.q}
                onChange={(e) => updateFaq(idx, "q", e.target.value)}
              />
            </div>
            <div className="mb-2">
              <label className="block text-sm font-medium mb-1">Answer</label>
              <textarea
                className="w-full border rounded px-2 py-1"
                value={item.a}
                onChange={(e) => updateFaq(idx, "a", e.target.value)}
              />
            </div>
            <div className="text-right">
              <button
                className="text-sm text-red-600"
                onClick={() => removeFaq(idx)}
                type="button"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button
          className="bg-green-600 text-white px-4 py-2 rounded"
          onClick={save}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save"}
        </button>
        <button
          className="px-4 py-2 border rounded"
          onClick={() => setForm(INITIAL_DATA)}
          type="button"
        >
          Reset
        </button>
      </div>

      <hr className="my-6" />

      <div>
        <h2 className="text-xl font-semibold mb-2">Preview</h2>
        <h3 className="text-lg font-bold">{form.title}</h3>
        {form.description ? <p className="mb-2">{form.description}</p> : null}
        <div className="space-y-4">
          {form.faqs.map((f, i) => (
            <div key={i}>
              <div className="font-semibold">Q: {f.q}</div>
              <div className="text-gray-700">A: {f.a}</div>
            </div>
          ))}
        </div>
        {form.contactUsDesc ? (
          <div className="mt-4">
            <h4 className="font-semibold">Contact Us</h4>
            <p>{form.contactUsDesc}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
