const LoadingWave = () => {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="flex h-24 items-end justify-center gap-2">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="loading-bar h-3 w-5 rounded-full bg-black"
            style={{
              animationDelay: `${item * 0.1}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default LoadingWave;
