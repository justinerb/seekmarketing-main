import * as React from "react"
import { Link } from "gatsby"
import Layout from "../components/Layout"

const NotFoundPage = () => {
  return (
    <Layout>
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center px-4">
      <h1 className="text-5xl font-bold text-red-600 mb-4">404</h1>
      <p className="text-xl font-semibold mb-2">Page Not Found</p>
      <p className="text-gray-600 mb-6">Sorry, the page you were looking for doesn’t exist or has been moved.</p>
      <Link
        to="/"
        className="inline-block px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition"
      >
        Go back home
      </Link>
    </main>
    </Layout>
  )
}

export default NotFoundPage