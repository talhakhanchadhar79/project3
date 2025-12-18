import React from 'react'
import AboutButton from '../components/AboutButton'
import image from 'next/image'
// ...existing code...
export default function Page() {
  return (
    <div className="min-h-screen space-y-8">
      <figure className="md:flex bg-slate-1000 rounded-xl p-8 md:p-0 dark:bg-slate-800">
        <img
          className="w-2 h-2 md:w-70 md:h-auto md:rounded-2 rounded-3 mx-auto"
          src="/khan.jpeg"
          alt="Talha Khan"
          width="700"
          height="300"
          style={{ borderRadius: "100%" }}
        />
        <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
          <blockquote>
            <p className="text-lg font-medium">
              “My name is Muhammad Talha Khan. I am from Pakistan and a Class 9
              student at Chenab College Jhang.”
            </p>
          </blockquote>
          <figcaption className="font-medium">
            <div className="text-red-500 dark:text-red-400">Talha Khan</div>


            <div className=":text-purple-100">Class 9 student</div>
            <AboutButton />
            <p className="mt-2 text-sm text-green-500">Click "see more" to know more about me.</p>
          </figcaption>
        </div>
      </figure>

      <div className="space-y-4">
        <div className="age-15 bg-red-600 shadow rounded p-6">age-15</div>
        <div className="height-5-10 bg-orange-600 shadow rounded p-5">height-5.10</div>
        <div className="weight-54kg bg-yellow-600 shadow rounded p-4">weight-54kg</div>
        <div className="region-64 bg-green-600 shadow rounded p-3">region-Muslim</div>
        <div className="cast-chadhar bg-blue-600 shadow rounded p-2">cast-Chadhar</div>
        <div className="country-pakistan bg-indigo-600 shadow rounded p-1">country-pakistan</div>
      </div>
       b
    </div>
  )
}
// ...existing code...