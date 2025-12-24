import { useEffect, useState } from 'react';
import { Mic, Sparkles, Brain, Zap, MessageSquare, Headphones, Radio } from 'lucide-react';
import { WaveAnimation } from './components/WaveAnimation';
import { CircleVisualizer } from './components/CircleVisualizer';

function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const useCases = [
    {
      icon: MessageSquare,
      title: 'Voice Assistants',
      description: 'Build intelligent conversational AI that understands context and intent'
    },
    {
      icon: Headphones,
      title: 'Customer Support',
      description: 'Automate support with natural voice interactions that feel human'
    },
    {
      icon: Radio,
      title: 'Content Creation',
      description: 'Generate voice content with emotion and natural speech patterns'
    },
    {
      icon: Brain,
      title: 'Analytics',
      description: 'Extract insights from voice data with advanced AI processing'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white overflow-x-hidden">
      <nav className="fixed top-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
              <Mic className="w-4 h-4" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              EchoNet
            </span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-cyan-400 transition-colors">How It Works</a>
            <a href="#use-cases" className="hover:text-cyan-400 transition-colors">Use Cases</a>
          </div>
          <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300">
            Get Started
          </button>
        </div>
      </nav>

      <section className="relative min-h-screen flex items-center justify-center pt-20 px-6">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <div className="mb-8 inline-flex items-center space-x-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-400">Next Generation Voice Intelligence</span>
          </div>

          <h1
            className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          >
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Voice Intelligence
            </span>
            <br />
            <span className="text-white">Reimagined</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
            Experience AI that doesn't just hear—it understands, adapts, and responds with human-like intelligence
          </p>

          <div className="h-32 md:h-48 w-full max-w-4xl mx-auto mb-12">
            <WaveAnimation color="#00f0ff" amplitude={60} frequency={0.015} speed={0.08} />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105">
              Start Building
              <Zap className="inline-block ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
            </button>
            <button className="px-8 py-4 border-2 border-cyan-500 rounded-full font-semibold text-lg hover:bg-cyan-500/10 transition-all duration-300">
              See Demo
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-cyan-500 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-cyan-500 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                How It Listens
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Advanced neural networks process every nuance of human speech
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { title: 'Capture', description: 'High-fidelity audio processing with noise cancellation', delay: '0s' },
              { title: 'Analyze', description: 'Deep learning models extract meaning and context', delay: '0.2s' },
              { title: 'Respond', description: 'Generate natural, contextually aware responses', delay: '0.4s' }
            ].map((step, index) => (
              <div
                key={index}
                className="group relative p-8 bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-2xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-500"
                style={{ animationDelay: step.delay }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <div className="w-16 h-16 mb-6 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 flex items-center justify-center border border-cyan-500/30">
                    <span className="text-2xl font-bold text-cyan-400">{index + 1}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                  <div className="mt-6 h-24">
                    <WaveAnimation color="#00f0ff" amplitude={20} frequency={0.03 + index * 0.01} speed={0.05} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 relative bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                AI Understanding
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Neural networks that comprehend intent, emotion, and context
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center border border-cyan-500/30 group-hover:border-cyan-500 transition-colors">
                  <Brain className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Context Awareness</h3>
                  <p className="text-gray-400">Understands the full conversation history and maintains context across interactions</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center border border-cyan-500/30 group-hover:border-cyan-500 transition-colors">
                  <Sparkles className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Emotion Detection</h3>
                  <p className="text-gray-400">Analyzes tone and sentiment to respond with appropriate emotional intelligence</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center border border-cyan-500/30 group-hover:border-cyan-500 transition-colors">
                  <Zap className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Real-time Processing</h3>
                  <p className="text-gray-400">Lightning-fast neural processing delivers responses in milliseconds</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <CircleVisualizer size={400} color="#00f0ff" />
            </div>
          </div>
        </div>
      </section>

      <section id="use-cases" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Use Cases
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Transform every interaction with voice intelligence
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon;
              return (
                <div
                  key={index}
                  className="group relative p-8 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl border border-cyan-500/20 hover:border-cyan-500 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative">
                    <div className="w-16 h-16 mb-6 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 flex items-center justify-center border border-cyan-500/30 group-hover:border-cyan-500 transition-colors">
                      <Icon className="w-8 h-8 text-cyan-400 group-hover:scale-110 transition-transform" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-white">{useCase.title}</h3>
                    <p className="text-gray-400">{useCase.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="mb-12 inline-block">
            <div className="relative">
              <div className="absolute inset-0 animate-ping">
                <div className="w-24 h-24 mx-auto rounded-full bg-cyan-500/20 border-4 border-cyan-500/50" />
              </div>
              <div className="relative w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
                <Mic className="w-12 h-12" />
              </div>
            </div>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Ready to Build?
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Join thousands of developers creating the future of voice AI
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="group px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full font-bold text-xl hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105">
              Get API Access
              <Zap className="inline-block ml-2 w-6 h-6 group-hover:rotate-12 transition-transform" />
            </button>
            <button className="px-10 py-5 border-2 border-cyan-500 rounded-full font-bold text-xl hover:bg-cyan-500/10 transition-all duration-300">
              View Documentation
            </button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-16 border-t border-cyan-500/20">
            <div>
              <div className="text-4xl font-bold text-cyan-400 mb-2">99.9%</div>
              <div className="text-gray-400">Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-400 mb-2">&lt;100ms</div>
              <div className="text-gray-400">Latency</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-400 mb-2">50+</div>
              <div className="text-gray-400">Languages</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-cyan-500/20 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-6 md:mb-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
                <Mic className="w-4 h-4" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                EchoNet
              </span>
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 EchoNet. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
