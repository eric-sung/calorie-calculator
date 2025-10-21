import Link from 'next/link';

export default function ToolsPage() {
  const tools = [
    {
      name: 'Calorie Calculator',
      description: 'Calculate your daily calorie needs based on your activity level and goals',
      href: '/tools/calculator',
    },
    {
      name: 'Exercise Calculator',
      description: 'Calculate calories burned during various exercises',
      href: '/tools/exercise',
    },
    {
      name: 'Video Downloader',
      description: 'Download videos from YouTube, TikTok, and Twitter',
      href: '/tools/video-downloader',
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Health & Fitness Tools</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Select a tool to get started with your health and fitness calculations
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          {tools.map((tool) => (
            <Link
              key={tool.name}
              href={tool.href}
              className="block p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{tool.name}</h2>
              <p className="text-gray-600">{tool.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
