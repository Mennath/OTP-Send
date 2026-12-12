
export default function AuthCard({ title, subtitle, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          {title}
        </h1>

        <p className="mb-6 text-sm text-gray-500">
          {subtitle}
        </p>

        {children}
      </div>
    </div>
  );
}
