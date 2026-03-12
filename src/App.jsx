import React, { useState } from 'react';
import { 
  Home, User, Briefcase, TrendingUp, Target, 
  MessageSquare, Send, X, ChevronRight, CheckCircle, 
  XCircle, AlertCircle, BookOpen, Award, Lock, Mail, LogIn
} from 'lucide-react';

// --- MAIN APP COMPONENT ---
const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { text: "Hi Hrishikesh! I'm your Placement AI. Ask me about your PRS, skill gaps, or upcoming drives.", isBot: true }
  ]);

  // Mock User Data based on synopsis
  const user = {
    name: "Hrishikesh Aditya Gokhale",
    rollNo: "25119",
    batch: "SY 13 & E13",
    prs: 78,
    skills: ["Python", "Machine Learning", "React", "PostgreSQL", "C++"],
    cgpa: 8.8
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // In a real app, you would validate credentials here via backend API
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('dashboard'); // Reset tab on logout
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    const userMessage = chatInput;
    setChatMessages([...chatMessages, { text: userMessage, isBot: false }]);
    setChatInput("");
    
    // Keyword-based Mock Bot Response
    setTimeout(() => {
      let botReply = "That's an interesting question. Try asking about your PRS, skill gaps, or upcoming drives!";
      const lowerInput = userMessage.toLowerCase();

      if (lowerInput.includes('20+') || lowerInput.includes('lpa') || lowerInput.includes('package')) {
        botReply = "To target a 20+ LPA package (like NVIDIA or PhonePe), focus heavily on advanced Data Structures, System Design (HLD/LLD), and ensure your CGPA stays above 8.5.";
      } else if (lowerInput.includes('prs')) {
        botReply = `Your current Placement Readiness Score is ${user.prs}%. You can improve this by completing your AWS Certification and adding a strong backend project.`;
      } else if (lowerInput.includes('skill') || lowerInput.includes('improve') || lowerInput.includes('learn')) {
        botReply = "You have a strong base in ML and Python. To become a more rounded SDE, I recommend learning Docker, Kubernetes, and System Design.";
      } else if (lowerInput.includes('drive') || lowerInput.includes('company')) {
        botReply = "The immediate upcoming drives are PhonePe (22 LPA) and Mastercard (12 LPA). Make sure your resume is updated before applying!";
      } else if (lowerInput.includes('hi') || lowerInput.includes('hello')) {
        botReply = `Hello ${user.name.split(' ')[0]}! How can I help you with your placement preparation today?`;
      }

      setChatMessages(prev => [...prev, { text: botReply, isBot: true }]);
    }, 1000);
  };

  // If not logged in, show the Login View
  if (!isAuthenticated) {
    return <LoginView onLogin={handleLogin} />;
  }

  // If logged in, show the Main Portal
  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      {/* Header - Matching PICT ERP Colors */}
      <header className="bg-[#24304c] text-white shadow-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#24304c] font-bold text-xs">
              PICT
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-wide hidden sm:block">PICT Autonomous, Pune</h1>
              <p className="text-xs text-blue-200">Placement Analysis & Recommendation System</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-sm font-medium">{user.name}</span>
              <span className="text-xs text-blue-200">Roll No: {user.rollNo}</span>
            </div>
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center font-bold">
              HG
            </div>
            <button 
              onClick={handleLogout}
              className="text-sm bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 flex space-x-1 overflow-x-auto">
          {[
            { id: 'dashboard', icon: Home, label: 'Dashboard' },
            { id: 'profile', icon: User, label: 'My Profile & Skills' },
            { id: 'recommendations', icon: TrendingUp, label: 'ML Recommendations' },
            { id: 'drives', icon: Briefcase, label: 'Placement Drives' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 border-b-2 text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600 bg-blue-50/50'
                  : 'border-transparent text-gray-600 hover:bg-gray-50'
              }`}
            >
              <tab.icon size={16} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="container mx-auto px-4 py-6 pb-24">
        {activeTab === 'dashboard' && <DashboardView user={user} setActiveTab={setActiveTab} />}
        {activeTab === 'profile' && <ProfileView user={user} />}
        {activeTab === 'recommendations' && <RecommendationsView user={user} />}
        {activeTab === 'drives' && <DrivesView />}
      </main>

      {/* AI Floating Chatbot Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        {isChatOpen ? (
          <div className="bg-white w-80 sm:w-96 rounded-lg shadow-2xl flex flex-col border border-gray-200 overflow-hidden">
            <div className="bg-[#24304c] text-white p-3 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <MessageSquare size={18} />
                <span className="font-semibold text-sm">Placement Assistant AI</span>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="hover:text-gray-300">
                <X size={18} />
              </button>
            </div>
            
            <div className="h-72 overflow-y-auto p-4 flex flex-col space-y-3 bg-gray-50">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`max-w-[85%] p-2.5 rounded-lg text-sm shadow-sm ${
                  msg.isBot 
                    ? 'bg-white border border-gray-200 text-gray-800 self-start rounded-tl-none' 
                    : 'bg-blue-600 text-white self-end rounded-tr-none'
                }`}>
                  {msg.text}
                </div>
              ))}
            </div>
            
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t flex space-x-2">
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about your skills or PRS..." 
                className="flex-1 text-sm border rounded-full px-4 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-gray-50"
              />
              <button 
                type="submit" 
                disabled={!chatInput.trim()}
                className="bg-blue-600 disabled:bg-blue-300 text-white p-2 rounded-full hover:bg-blue-700 transition-colors"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        ) : (
          <button 
            onClick={() => setIsChatOpen(true)}
            className="bg-[#24304c] hover:bg-blue-800 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-105 flex items-center justify-center"
          >
            <MessageSquare size={24} />
          </button>
        )}
      </div>
    </div>
  );
};

/* --- LOGIN COMPONENT --- */
const LoginView = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl overflow-hidden w-full max-w-4xl flex flex-col md:flex-row">
        
        {/* Left Side - Branding */}
        <div className="bg-[#24304c] text-white md:w-1/2 p-10 flex flex-col justify-center items-center text-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-[#24304c] font-bold text-2xl mb-6 shadow-lg">
            PICT
          </div>
          <h1 className="text-3xl font-bold mb-4">Welcome to PICT Portal</h1>
          <p className="text-blue-200 text-sm mb-8 leading-relaxed">
            Student Placement Analysis and Recommendation System. 
            Empowering your career journey with Data-Driven Insights.
          </p>
          <div className="bg-white/10 p-4 rounded-lg border border-white/20">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-200 mb-1">Academic Year</p>
            <p className="font-bold">2025 - 2026</p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="md:w-1/2 p-10 flex flex-col justify-center bg-white">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Student Login</h2>
            <p className="text-sm text-gray-500">Please enter your ERP credentials to continue.</p>
          </div>

          <form onSubmit={onLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number / Registration ID</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. 25119"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input id="remember-me" type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                  Remember me
                </label>
              </div>
              <div className="text-sm">
                <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                  Forgot password?
                </a>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#24304c] hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              <LogIn className="w-4 h-4 mr-2" /> Sign In
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-400">Authorized Personnel Only. Connected to PostgreSQL & ML Pipeline.</p>
          </div>
        </div>
      </div>
    </div>
  );
};


/* --- SUB COMPONENTS --- */
const DashboardView = ({ user, setActiveTab }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    
    {/* PRS Score Card */}
    <div className="bg-white p-5 rounded-lg shadow border border-gray-200 flex flex-col items-center justify-center text-center">
      <h3 className="text-gray-500 font-semibold mb-2">Placement Readiness Score (PRS)</h3>
      <div className="relative w-32 h-32 flex items-center justify-center mt-4">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="64" cy="64" r="56" fill="none" stroke="#e5e7eb" strokeWidth="12" />
          <circle 
            cx="64" cy="64" r="56" fill="none" stroke="#2563eb" strokeWidth="12" 
            strokeDasharray="351.85" strokeDashoffset={351.85 - (351.85 * user.prs) / 100} 
            className="transition-all duration-1000 ease-in-out"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-3xl font-bold text-gray-800">{user.prs}%</span>
          <span className="text-xs text-green-600 font-medium">High Probability</span>
        </div>
      </div>
      <p className="text-sm text-gray-500 mt-4">Based on ML Logistic Regression Model.</p>
    </div>

    {/* Quick Stats & Notifications */}
    <div className="bg-white p-5 rounded-lg shadow border border-gray-200">
      <h3 className="text-gray-800 font-semibold border-b pb-2 mb-4 flex items-center">
        <Target size={18} className="mr-2 text-blue-600"/> Overview
      </h3>
      <ul className="space-y-4">
        <li className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Active Applications</span>
          <span className="font-bold bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">3</span>
        </li>
        <li className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Profile Completion</span>
          <span className="font-bold text-green-600">85%</span>
        </li>
        <li className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Upcoming Tests</span>
          <span className="font-bold bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs">1</span>
        </li>
      </ul>
      <button 
        onClick={() => setActiveTab('profile')}
        className="w-full mt-6 text-sm text-blue-600 font-medium hover:underline text-left flex items-center"
      >
        Update your profile <ChevronRight size={14} className="ml-1"/>
      </button>
    </div>

    {/* Upcoming Drives Snapshot */}
    <div className="bg-white p-5 rounded-lg shadow border border-gray-200">
      <h3 className="text-gray-800 font-semibold border-b pb-2 mb-4 flex items-center">
        <Briefcase size={18} className="mr-2 text-blue-600"/> Upcoming Drives
      </h3>
      <div className="space-y-3">
        {['TCS Digital', 'Barclays', 'Mastercard'].map((company, i) => (
          <div key={i} className="flex justify-between items-center bg-gray-50 p-2 rounded border">
            <div>
              <p className="font-medium text-sm text-gray-800">{company}</p>
              <p className="text-xs text-gray-500">SDE Role</p>
            </div>
            {i === 1 ? (
              <span className="text-xs flex items-center text-red-600"><XCircle size={12} className="mr-1"/> Not-Eligible</span>
            ) : (
              <span className="text-xs flex items-center text-green-600"><CheckCircle size={12} className="mr-1"/> Eligible</span>
            )}
          </div>
        ))}
      </div>
      <button 
        onClick={() => setActiveTab('drives')}
        className="w-full mt-4 text-sm text-blue-600 font-medium hover:underline text-left flex items-center"
      >
        View all drives <ChevronRight size={14} className="ml-1"/>
      </button>
    </div>
  </div>
);

const ProfileView = ({ user }) => (
  <div className="bg-white rounded-lg shadow border border-gray-200">
    <div className="p-6 border-b">
      <h2 className="text-xl font-bold text-gray-800 flex items-center">
        <User className="mr-2 text-blue-600" /> Student Profile
      </h2>
    </div>
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Academics */}
      <div>
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 border-b pb-1">Academic Details</h3>
        <div className="space-y-3">
          <div className="flex justify-between"><span className="text-gray-600">Name:</span> <span className="font-medium text-gray-900">{user.name}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Roll No:</span> <span className="font-medium text-gray-900">{user.rollNo}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Batch:</span> <span className="font-medium text-gray-900">{user.batch}</span></div>
          <div className="flex justify-between"><span className="text-gray-600">Current CGPA:</span> <span className="font-medium text-gray-900">{user.cgpa}</span></div>
        </div>
      </div>

      {/* Skills */}
      <div>
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 border-b pb-1">Current Skills</h3>
        <div className="flex flex-wrap gap-2">
          {user.skills.map(skill => (
            <span key={skill} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full border border-blue-100 flex items-center">
              {skill}
            </span>
          ))}
          <button className="px-3 py-1 border border-dashed border-gray-300 text-gray-500 text-sm rounded-full hover:bg-gray-50">
            + Add Skill
          </button>
        </div>

        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mt-6 mb-4 border-b pb-1">Certifications</h3>
        <ul className="space-y-2">
          <li className="flex items-center text-sm text-gray-700">
            <Award size={16} className="text-yellow-500 mr-2"/> AWS Cloud Practitioner
          </li>
          <li className="flex items-center text-sm text-gray-700">
            <Award size={16} className="text-yellow-500 mr-2"/> React Developer Certification
          </li>
        </ul>
      </div>
    </div>
  </div>
);

const RecommendationsView = ({ user }) => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-[#24304c] to-blue-800 text-white p-6 rounded-lg shadow-md flex justify-between items-center">
      <div>
        <h2 className="text-xl font-bold mb-1">AI Career Recommendations</h2>
        <p className="text-blue-100 text-sm max-w-2xl">
          Based on our ML Models analyzing PICT's historical placement data, here are your most suited job roles and the skills you need to acquire.
        </p>
      </div>
      <TrendingUp size={48} className="text-blue-200 opacity-50 hidden md:block" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Recommended Roles */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Predicted Job Roles</h3>
        <div className="space-y-4">
          <div className="p-4 border rounded-lg border-green-200 bg-green-50">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-green-900">Software Development Engineer (SDE)</h4>
              <span className="bg-green-200 text-green-800 text-xs font-bold px-2 py-1 rounded">85% Match</span>
            </div>
            <p className="text-sm text-green-800 mb-2">Strong alignment with your C++, Python, and React skills.</p>
          </div>

          <div className="p-4 border rounded-lg border-blue-200 bg-blue-50">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-blue-900">Data Analyst / ML Engineer</h4>
              <span className="bg-blue-200 text-blue-800 text-xs font-bold px-2 py-1 rounded">70% Match</span>
            </div>
            <p className="text-sm text-blue-800 mb-2">Good foundation in Python & ML, but lacks some core data engineering tools.</p>
          </div>
        </div>
      </div>

      {/* Gap Analysis / Required Skills */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <AlertCircle size={20} className="text-orange-500 mr-2"/> Skill Gap Analysis
        </h3>
        <p className="text-sm text-gray-600 mb-4">To improve your PRS and qualify for top-tier companies, focus on acquiring these skills:</p>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 border rounded hover:shadow-sm transition-shadow">
            <div className="flex items-center">
              <BookOpen size={18} className="text-gray-400 mr-3"/>
              <div>
                <p className="font-medium text-gray-800 text-sm">System Design</p>
                <p className="text-xs text-gray-500">Required for high-CTC SDE roles</p>
              </div>
            </div>
            <button className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded">View Resources</button>
          </div>
          
          <div className="flex items-center justify-between p-3 border rounded hover:shadow-sm transition-shadow">
            <div className="flex items-center">
              <BookOpen size={18} className="text-gray-400 mr-3"/>
              <div>
                <p className="font-medium text-gray-800 text-sm">Docker & Kubernetes</p>
                <p className="text-xs text-gray-500">Missing for backend/DevOps tracks</p>
              </div>
            </div>
            <button className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded">View Resources</button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const DrivesView = () => {
  const drives = [
    { name: "PhonePe", role: "Software Engineer", ctc: "22 LPA", deadline: "28 Feb 2026", status: "Eligible" },
    { name: "Barclays", role: "BA3 - Developer", ctc: "14 LPA", deadline: "01 Mar 2026", status: "Not-Eligible", reason: "Requires 9.0+ CGPA" },
    { name: "Mastercard", role: "Associate Analyst", ctc: "12 LPA", deadline: "05 Mar 2026", status: "Applied" },
    { name: "NVIDIA", role: "System Software Engineer", ctc: "25 LPA", deadline: "10 Mar 2026", status: "Eligible" }
  ];

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="p-6 border-b flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Current Placement Drives</h2>
        <input 
          type="text" 
          placeholder="Search companies..." 
          className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:border-blue-500"
        />
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
              <th className="p-4 border-b font-semibold">Company</th>
              <th className="p-4 border-b font-semibold">Role</th>
              <th className="p-4 border-b font-semibold">CTC</th>
              <th className="p-4 border-b font-semibold">Deadline</th>
              <th className="p-4 border-b font-semibold">Status</th>
              <th className="p-4 border-b font-semibold text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {drives.map((drive, i) => (
              <tr key={i} className="hover:bg-gray-50 border-b last:border-0 transition-colors">
                <td className="p-4 font-medium text-gray-900">{drive.name}</td>
                <td className="p-4 text-gray-700 text-sm">{drive.role}</td>
                <td className="p-4 text-gray-700 text-sm font-medium">{drive.ctc}</td>
                <td className="p-4 text-gray-500 text-sm">{drive.deadline}</td>
                <td className="p-4">
                  {drive.status === 'Eligible' && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      <CheckCircle size={12} className="mr-1" /> Eligible
                    </span>
                  )}
                  {drive.status === 'Not-Eligible' && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 group relative cursor-help">
                      <XCircle size={12} className="mr-1" /> Not-Eligible
                      <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block w-32 bg-gray-800 text-white text-xs text-center p-1 rounded">
                        {drive.reason}
                      </div>
                    </span>
                  )}
                  {drive.status === 'Applied' && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      Applied
                    </span>
                  )}
                </td>
                <td className="p-4 text-center">
                  <button 
                    disabled={drive.status !== 'Eligible'}
                    className={`text-sm font-medium px-4 py-1.5 rounded ${
                      drive.status === 'Eligible' 
                        ? 'bg-blue-600 text-white hover:bg-blue-700' 
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {drive.status === 'Applied' ? 'View' : 'Apply'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;