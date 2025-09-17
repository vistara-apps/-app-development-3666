import React from 'react'
import { Link } from 'react-router-dom'
import { PawPrint, Heart, Users, Calendar, Star } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/10">
      {/* Header */}
      <header className="relative z-10">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <PawPrint className="w-8 h-8 text-primary" />
              <span className="ml-3 text-xl font-bold text-primary">RescueMatch</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/app" className="btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Connect, Care, Adopt
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Streamlining Animal Rescue with AI-powered matching and operational tools
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/app" className="btn-primary text-lg px-8 py-3">
              Start Rescuing
            </Link>
            <button className="btn-secondary text-lg px-8 py-3">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Everything You Need to Save More Lives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <PawPrint className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Smart Animal Profiling</h3>
              <p className="text-gray-600">AI-powered breed and age estimation from photos</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Perfect Matching</h3>
              <p className="text-gray-600">Connect animals with ideal adopters and fosters</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Volunteer Management</h3>
              <p className="text-gray-600">Streamlined task assignment and scheduling</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Easy Donations</h3>
              <p className="text-gray-600">Simplified fundraising and transaction processing</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Making a Real Impact</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">2,500+</div>
              <div className="text-gray-600">Animals Rescued</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">150+</div>
              <div className="text-gray-600">Partner Shelters</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-gray-600">Successful Matches</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Animal Rescue?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of shelters already using RescueMatch to save more lives
          </p>
          <Link to="/app" className="bg-white text-primary px-8 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors">
            Start Your Free Trial
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-8 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <div className="flex items-center justify-center mb-4">
            <PawPrint className="w-6 h-6 text-primary" />
            <span className="ml-2 text-lg font-bold text-white">RescueMatch</span>
          </div>
          <p>&copy; 2024 RescueMatch. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}