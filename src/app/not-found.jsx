import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      className="min-h-[70vh] flex items-center justify-center px-4 py-12"
      style={{ backgroundColor: '#F8FAF7' }}
    >
      <div
        className="max-w-md w-full text-center space-y-4 p-8 bg-white rounded-3xl shadow-sm"
        style={{ border: '1px solid rgba(75, 127, 58, 0.18)' }}
      >
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto font-bold text-2xl"
          style={{
            backgroundColor: '#F2F8EF',
            border: '1px solid #C9DFBC',
            color: '#38662D',
          }}
        >
          404
        </div>
        <h1 className="text-xl font-bold m-0" style={{ color: '#102033' }}>
          Page Not Found
        </h1>
        <p className="text-sm m-0 leading-relaxed" style={{ color: '#445668' }}>
          The civic portal resource or official documentation page you are looking
          for does not exist or has been relocated.
        </p>
        <div className="pt-2">
          <Link href="/" className="btn-primary text-xs sm:text-sm">
            Return to Civic Home
          </Link>
        </div>
      </div>
    </div>
  );
}
