import React, { useState } from 'react';
import { Heart, Home, Sparkles, Star, Mail, Book, Users, GraduationCap, MessageCircle } from 'lucide-react';

export default function TwoDensLanding() {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div className="space-y-6 relative z-10">
              <div className="inline-block bg-yellow-300 px-6 py-2 rounded-full border-4 border-black shadow-lg rotate-1">
                <span className="font-bold text-black text-sm">NEW CHILDREN'S BOOK</span>
              </div>
              
              <h1 className="text-6xl md:text-7xl font-black text-white leading-tight" style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.3)' }}>
                TWO DENS FOR POPPY
              </h1>
              
              <p className="text-2xl text-white font-bold leading-relaxed">
                An uplifting story about a wolf pup learning that love doesn't divide—it multiplies across two homes
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="bg-yellow-300 hover:bg-yellow-400 text-black font-black text-lg px-8 py-4 rounded-full border-4 border-black shadow-lg transform hover:scale-105 transition-transform">
                  GET NOTIFIED! ✨
                </button>
                <button className="bg-transparent hover:bg-white/20 text-white font-black text-lg px-8 py-4 rounded-full border-4 border-white shadow-lg">
                  LEARN MORE
                </button>
              </div>
              
              <p className="text-white font-semibold text-lg">
                Written by <span className="border-b-4 border-yellow-300">Courtney Mitchell</span>
              </p>
            </div>
            
            {/* Right Column - Book Image */}
            <div className="relative">
              <div className="relative bg-white rounded-3xl border-8 border-black shadow-2xl p-8 transform rotate-2">
                <div className="bg-gradient-to-br from-orange-300 to-pink-300 rounded-2xl border-4 border-black aspect-[3/4] flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-6xl mb-4">🐺</div>
                    <div className="font-black text-4xl text-purple-900 mb-2">TWO DENS</div>
                    <div className="font-black text-3xl text-purple-900">FOR POPPY</div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <Star className="absolute -top-4 -right-4 w-12 h-12 text-yellow-300 fill-yellow-300 animate-pulse" />
              <Heart className="absolute -bottom-4 -left-4 w-10 h-10 text-pink-300 fill-pink-300" />
              <Sparkles className="absolute top-1/2 -right-8 w-8 h-8 text-blue-300" />
            </div>
          </div>
        </div>
      </section>

      {/* About the Book */}
      <section className="px-6 py-20 bg-amber-50">
        <div className="max-w-5xl mx-auto">
          <div className="inline-block bg-teal-400 px-8 py-3 rounded-full border-4 border-black shadow-lg mb-8">
            <span className="font-black text-white text-xl">ABOUT THE BOOK</span>
          </div>
          
          <p className="text-2xl text-gray-800 font-semibold text-center mb-12 leading-relaxed">
            A gentle, validating story that helps children understand that family love grows and adapts—it never disappears
          </p>
          
          <div className="bg-white rounded-3xl border-6 border-black shadow-2xl p-10 mb-12">
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                Poppy is a wolf pup who loves adventures, cozy bedtime stories, and her two moms. But when her moms decide to live in separate dens, Poppy's world changes. She has questions, big feelings, and worries about what "two homes" really means.
              </p>
              <p>
                Through gentle conversations with both moms, Poppy discovers that she doesn't have to choose. Love isn't split in half—it expands. Her moms help her see that having two dens means twice the places to feel safe, twice the bedtime snuggles, and twice the people cheering her on.
              </p>
              <p>
                <strong>Two Dens for Poppy</strong> is a story about resilience, hope, and the many ways families can look after separation. It's for every child learning to call two places home.
              </p>
            </div>
          </div>
          
          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-pink-300 rounded-2xl border-4 border-black shadow-lg p-6 text-center transform hover:-rotate-1 transition-transform">
              <Home className="w-12 h-12 mx-auto mb-4 text-purple-900" />
              <h3 className="font-black text-2xl text-purple-900 mb-2">FOR FAMILIES</h3>
              <p className="text-purple-900 font-semibold">Especially LGBTQ+ families navigating change</p>
            </div>
            
            <div className="bg-blue-300 rounded-2xl border-4 border-black shadow-lg p-6 text-center transform hover:rotate-1 transition-transform">
              <Heart className="w-12 h-12 mx-auto mb-4 text-purple-900 fill-purple-900" />
              <h3 className="font-black text-2xl text-purple-900 mb-2">TWO HOMES</h3>
              <p className="text-purple-900 font-semibold">A story that validates new family structures</p>
            </div>
            
            <div className="bg-yellow-300 rounded-2xl border-4 border-black shadow-lg p-6 text-center transform hover:-rotate-1 transition-transform">
              <Sparkles className="w-12 h-12 mx-auto mb-4 text-purple-900" />
              <h3 className="font-black text-2xl text-purple-900 mb-2">HOPE & HEALING</h3>
              <p className="text-purple-900 font-semibold">Gentle reassurance for big transitions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Matters */}
      <section className="px-6 py-20 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400">
        <div className="max-w-6xl mx-auto">
          <div className="inline-block bg-white px-8 py-3 rounded-full border-4 border-black shadow-lg mb-12">
            <span className="font-black text-purple-900 text-xl">WHY IT MATTERS</span>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-2xl border-4 border-black shadow-xl p-8">
              <Users className="w-12 h-12 mb-4 text-pink-500" />
              <h3 className="font-black text-2xl text-gray-900 mb-3">LGBTQ+ FAMILIES</h3>
              <p className="text-gray-700 font-medium leading-relaxed">
                This book centers two-mom families and shows kids that their family structure is beautiful, valid, and worthy of celebration—even during hard times.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl border-4 border-black shadow-xl p-8">
              <GraduationCap className="w-12 h-12 mb-4 text-blue-500" />
              <h3 className="font-black text-2xl text-gray-900 mb-3">EDUCATORS</h3>
              <p className="text-gray-700 font-medium leading-relaxed">
                A gentle classroom tool for discussing diverse families, transitions, and emotional literacy with young learners in an inclusive way.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl border-4 border-black shadow-xl p-8">
              <MessageCircle className="w-12 h-12 mb-4 text-teal-500" />
              <h3 className="font-black text-2xl text-gray-900 mb-3">THERAPISTS & COUNSELORS</h3>
              <p className="text-gray-700 font-medium leading-relaxed">
                A bibliotherapy resource that opens conversations about separation, resilience, and adapting to change with children and families.
              </p>
            </div>
          </div>
          
          {/* Quote Block */}
          <div className="bg-yellow-300 rounded-3xl border-6 border-black shadow-2xl p-10 text-center">
            <div className="text-6xl mb-4">💛</div>
            <blockquote className="text-2xl font-bold text-gray-900 leading-relaxed mb-4 italic">
              "I wrote this book because I couldn't find it when I needed it most. Every child deserves to see their family reflected in stories—especially during the hardest moments."
            </blockquote>
            <p className="font-black text-xl text-gray-900">— COURTNEY MITCHELL</p>
          </div>
        </div>
      </section>

      {/* Email Signup */}
      <section className="px-6 py-20 bg-gradient-to-r from-teal-400 via-blue-400 to-purple-400">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-5xl font-black text-white mb-4" style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.3)' }}>
            JOIN THE READER LIST!
          </h2>
          <p className="text-2xl text-white font-bold mb-8">
            Get launch alerts, exclusive peeks, and a FREE Parent Guide when the book releases
          </p>
          
          <div className="bg-white rounded-2xl border-4 border-black shadow-2xl p-8 mb-8">
            <div className="space-y-4 mb-6">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-6 py-4 text-lg border-4 border-black rounded-full focus:outline-none focus:ring-4 focus:ring-yellow-300"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-6 py-4 text-lg border-4 border-black rounded-full focus:outline-none focus:ring-4 focus:ring-yellow-300"
              />
            </div>
            
            <button 
              onClick={handleSubmit}
              className="w-full bg-pink-400 hover:bg-pink-500 text-white font-black text-2xl px-8 py-5 rounded-full border-4 border-black shadow-lg transform hover:scale-105 transition-transform"
            >
              {submitted ? '✓ YOU\'RE ON THE LIST!' : 'SIGN ME UP!'}
            </button>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-yellow-300 px-6 py-3 rounded-full border-4 border-black shadow-lg">
              <span className="font-black text-black">📬 LAUNCH ALERTS</span>
            </div>
            <div className="bg-pink-300 px-6 py-3 rounded-full border-4 border-black shadow-lg">
              <span className="font-black text-black">📚 FREE RESOURCES</span>
            </div>
            <div className="bg-blue-300 px-6 py-3 rounded-full border-4 border-black shadow-lg">
              <span className="font-black text-black">👀 EXCLUSIVE PEEKS</span>
            </div>
          </div>
        </div>
      </section>

      {/* About the Author */}
      <section className="px-6 py-20 bg-amber-50">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block bg-orange-400 px-8 py-3 rounded-full border-4 border-black shadow-lg mb-8">
            <span className="font-black text-white text-xl">ABOUT THE AUTHOR</span>
          </div>
          
          <div className="bg-white rounded-3xl border-6 border-black shadow-2xl p-10">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-shrink-0">
                <div className="w-40 h-40 rounded-full border-6 border-black bg-gradient-to-br from-pink-300 to-purple-300 flex items-center justify-center text-6xl shadow-xl">
                  👩‍💻
                </div>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-black text-4xl text-gray-900 mb-4">COURTNEY MITCHELL</h3>
                <div className="space-y-3 text-lg text-gray-700 leading-relaxed">
                  <p>
                    Courtney is a parent, writer, and designer who believes every child deserves to see their family in the pages of a book.
                  </p>
                  <p>
                    This story was inspired by her own family's separation and how she and her kids leaned on children's books during that transition. When she couldn't find stories showing two-mom families navigating divorce, she decided to create one.
                  </p>
                </div>
                
                <div className="mt-6 inline-block bg-yellow-200 px-6 py-3 rounded-2xl border-4 border-black shadow-lg transform -rotate-1">
                  <p className="font-bold text-gray-900 italic">
                    ✨ Dedicated to every child learning to love two homes...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-purple-900 text-white py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-5xl mb-4">🐺💜</div>
          <h4 className="font-black text-2xl mb-2">TWO DENS FOR POPPY</h4>
          <p className="text-lg font-semibold mb-4">
            A story about love, resilience, and the beautiful ways families grow
          </p>
          <p className="text-sm opacity-80">
            Coming soon from Courtney Mitchell
          </p>
        </div>
      </footer>
    </div>
  );
}