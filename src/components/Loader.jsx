function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <div className="w-10 h-10 border-2 border-gold border-t-transparent rounded-full animate-spin"></div>
      <p className="text-muted text-sm">Loading hotels...</p>
    </div>
  );
}

export default Loader;
