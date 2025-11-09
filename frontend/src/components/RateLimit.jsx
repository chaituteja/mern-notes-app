const RateLimit = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center">
        <p className="font-bold text-xl text-base-content mb-1">
          You have made too many requests. Please wait for some time
        </p>
      </div>
    </div>
  );
};
export default RateLimit;
