/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  safelist: [
    // Common background colors
    'bg-white', 'bg-black', 'bg-gray-50', 'bg-gray-100', 'bg-gray-200', 'bg-gray-300', 'bg-gray-400', 'bg-gray-500', 'bg-gray-600', 'bg-gray-700', 'bg-gray-800', 'bg-gray-900',
    'bg-orange-500', 'bg-blue-500', 'bg-purple-500', 'bg-red-500', 'bg-yellow-400',
    // Common padding
    'p-2', 'p-3', 'p-4', 'p-6', 'p-8', 'px-2', 'px-3', 'px-4', 'px-6', 'px-8', 'py-2', 'py-3', 'py-4', 'py-6', 'py-8', 'py-12',
    'pb-3', 'pb-4', 'pb-6', 'pb-8', 'pt-2', 'pt-4', 'pt-6', 'pt-8', 'pt-12', 'pl-4', 'pl-6', 'pl-8', 'pr-4', 'pr-6', 'pr-8', 'pr-12',
    // Common margin
    'm-2', 'm-3', 'm-4', 'm-6', 'm-8', 'mx-1', 'mx-2', 'mx-3', 'mx-4', 'mx-6', 'mx-8', '-mx-4', 'my-2', 'my-4', 'my-6', 'my-8',
    'mb-1', 'mb-2', 'mb-3', 'mb-4', 'mb-6', 'mb-8', 'mb-12', 'mt-1', 'mt-2', 'mt-4', 'mt-6', 'mt-8', 'mt-auto',
    'ml-2', 'mr-2', 
    // Positioning (top, right, left, bottom)
    'top-4', 'top-12', 'top-48', 'top-64', 'top-80', '-top-2',
    'right-4', 'right-6',
    'left-6',
    'bottom-48', 'bottom-72',
    'z-10',
    // Common text sizes
    'text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl', 'text-4xl', 'text-6xl', 'text-8xl',
    // Common text colors
    'text-white', 'text-black', 'text-gray-400', 'text-gray-500', 'text-gray-600', 'text-gray-700', 'text-gray-900', 'text-blue-600',
    // Common layout
    'flex', 'flex-1', 'flex-row', 'flex-grow', 'items-center', 'items-start', 'items-end', 'justify-center', 'justify-between', 'gap-2', 'gap-3', 'gap-4',
    // Common sizing
    'w-full', 'w-12', 'w-14', 'h-2', 'h-12', 'h-14', 'h-48', 'h-px',
    // Common borders
    'border', 'border-gray-300', 'rounded-full', 'rounded-xl', 'rounded-2xl', 'rounded-3xl', 'rounded-l-xl', 'rounded-r-xl',
    // Common positioning
    'absolute', 'relative', 'static',
    // Text alignment
    'text-center', 'text-left', 'text-right',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
