export default function AdminGalleryPage() {
  return (
    <div>
      <h1 className="text-3xl font-bebas text-white tracking-widest mb-8 uppercase">Manage Gallery</h1>
      <div className="bg-secondary p-10 rounded-2xl border border-white/5 text-center">
        <p className="text-gray-400 mb-6">
          Gallery CRUD requires Firebase Storage integration for image uploads.
          This is a placeholder for the Gallery Admin interface.
        </p>
        <p className="text-sm text-gray-500">
          In a production build, this would include an image dropzone uploading to `ref(storage, &apos;gallery/&apos;)`
          and saving the URL to the `gallery` Firestore collection.
        </p>
      </div>
    </div>
  );
}
