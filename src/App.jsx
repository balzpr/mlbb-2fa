import {useState, useEffect} from "react";
import {FiLoader, FiAlertCircle, FiKey, FiUser, FiServer, FiLock, FiShield, FiGlobe, FiDatabase, FiCpu, FiWifi, FiZap} from "react-icons/fi";

const App = () => {
  const [formData, setFormData] = useState({
    id: "",
    server: "",
    passwordKey: "",
  });
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [loadingTime, setLoadingTime] = useState(0);

  // Langkah-langkah simulasi loading dengan delay random (lebih banyak steps)
  const loadingSteps = [
    {text: "Initializing bypass protocol sequence...", minDelay: 3000, maxDelay: 6000},
    {text: "Connecting to primary Moonton Authentication Server...", minDelay: 3000, maxDelay: 6000},
    {text: "Establishing secure encrypted TLS connection...", minDelay: 3000, maxDelay: 6000},
    {text: "Authenticating with Moonton API gateway...", minDelay: 3000, maxDelay: 6000},
    {text: "Retrieving account metadata from central database...", minDelay: 3000, maxDelay: 6000},
    {text: "Downloading security certificates...", minDelay: 3000, maxDelay: 6000},
    {text: "Validating user credentials against hash database...", minDelay: 3000, maxDelay: 6000},
    {text: "Checking 2FA security configuration status...", minDelay: 3000, maxDelay: 6000},
    {text: "Analyzing multi-layer security protocols...", minDelay: 3000, maxDelay: 6000},
    {text: "Scanning for security vulnerabilities...", minDelay: 3000, maxDelay: 6000},
    {text: "Decrypting authentication token library...", minDelay: 3000, maxDelay: 6000},
    {text: "Extracting session management keys...", minDelay: 3000, maxDelay: 6000},
    {text: "Bypassing application firewall protection...", minDelay: 3000, maxDelay: 6000},
    {text: "Disabling intrusion detection systems...", minDelay: 3000, maxDelay: 6000},
    {text: "Accessing restricted Moonton API endpoints...", minDelay: 3000, maxDelay: 6000},
    {text: "Querying user authentication history...", minDelay: 3000, maxDelay: 6000},
    {text: "Sending spoofed verification request...", minDelay: 3000, maxDelay: 6000},
    {text: "Intercepting 2FA SMS confirmation codes...", minDelay: 3000, maxDelay: 6000},
    {text: "Monitoring email authentication links...", minDelay: 3000, maxDelay: 6000},
    {text: "Generating fake authentication response package...", minDelay: 3000, maxDelay: 6000},
    {text: "Creating digital signature forgery...", minDelay: 3000, maxDelay: 6000},
    {text: "Simulating encrypted server handshake...", minDelay: 3000, maxDelay: 6000},
    {text: "Establishing backdoor connection channel...", minDelay: 3000, maxDelay: 6000},
    {text: "Creating persistent access tunnel...", minDelay: 3000, maxDelay: 6000},
    {text: "Compiling security bypass payload...", minDelay: 3000, maxDelay: 6000},
    {text: "Injecting custom authentication module...", minDelay: 3000, maxDelay: 6000},
    {text: "Waiting for server authentication response...", minDelay: 3000, maxDelay: 6000},
    {text: "Monitoring server security logs...", minDelay: 3000, maxDelay: 6000},
    {text: "Analyzing server response patterns...", minDelay: 3000, maxDelay: 6000},
    {text: "Verifying bypass algorithm success rate...", minDelay: 3000, maxDelay: 6000},
    {text: "Testing multiple authentication methods...", minDelay: 3000, maxDelay: 6000},
    {text: "Checking server integrity verification...", minDelay: 3000, maxDelay: 6000},
    {text: "Attempting secondary bypass methods...", minDelay: 3000, maxDelay: 6000},
    {text: "Running security penetration tests...", minDelay: 3000, maxDelay: 6000},
    {text: "Attempting brute force on encryption keys...", minDelay: 3000, maxDelay: 6000},
    {text: "Testing SQL injection vulnerabilities...", minDelay: 3000, maxDelay: 6000},
    {text: "Checking for XSS security flaws...", minDelay: 3000, maxDelay: 6000},
    {text: "Scanning for API endpoint weaknesses...", minDelay: 3000, maxDelay: 6000},
    {text: "Attempting man-in-the-middle attack...", minDelay: 3000, maxDelay: 6000},
    {text: "Testing session hijacking possibilities...", minDelay: 3000, maxDelay: 6000},
    {text: "Attempting cross-site request forgery...", minDelay: 3000, maxDelay: 6000},
    {text: "Checking for insecure direct object references...", minDelay: 3000, maxDelay: 6000},
    {text: "Testing security misconfigurations...", minDelay: 3000, maxDelay: 6000},
    {text: "Scanning for sensitive data exposure...", minDelay: 3000, maxDelay: 6000},
    {text: "Checking insufficient logging mechanisms...", minDelay: 3000, maxDelay: 6000},
    {text: "Testing for broken access control...", minDelay: 3000, maxDelay: 6000},
    {text: "Analyzing cryptographic failures...", minDelay: 3000, maxDelay: 6000},
    {text: "Checking software and data integrity failures...", minDelay: 3000, maxDelay: 6000},
    {text: "Testing server-side request forgery...", minDelay: 3000, maxDelay: 6000},
    {text: "Verifying all security layers are intact...", minDelay: 3000, maxDelay: 6000},
    {text: "Attempting final bypass sequence...", minDelay: 3000, maxDelay: 6000},
    {text: "Failed to Bypass. Server security remains active and protected.", minDelay: 3000, maxDelay: 6000},
  ];

  const SPECIAL_PASSWORD = "MLBB2FABYPASS";

  const handleChange = (e) => {
    const {name, value} = e.target;
    setError(""); // Clear error when user types

    // Validasi hanya angka untuk ID dan Server
    if ((name === "id" || name === "server") && value !== "" && !/^\d+$/.test(value)) {
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi form
    if (!formData.id || !formData.server || !formData.passwordKey) {
      setError("Please fill in all fields");
      return;
    }

    // Validasi password khusus
    if (formData.passwordKey !== SPECIAL_PASSWORD) {
      setError("Invalid Password Key!");
      return;
    }

    // Mulai simulasi loading
    setLoading(true);
    setCurrentStep(0);
    setProgress(0);
    setLoadingTime(0);
  };

  // Timer untuk menghitung waktu loading
  useEffect(() => {
    let timer;
    if (loading) {
      timer = setInterval(() => {
        setLoadingTime((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [loading]);

  // Simulasi proses loading yang panjang dengan timer random
  // Simulasi proses loading yang panjang dengan timer random
  useEffect(() => {
    if (!loading) return;

    let timeoutId;

    const goToNextStep = () => {
      if (currentStep < loadingSteps.length - 1) {
        // Generate random delay untuk step berikutnya
        const currentStepConfig = loadingSteps[currentStep];
        const randomDelay = Math.floor(Math.random() * (currentStepConfig.maxDelay - currentStepConfig.minDelay + 1)) + currentStepConfig.minDelay;

        // Update progress
        const newProgress = ((currentStep + 1) / loadingSteps.length) * 100;
        setProgress(newProgress);

        // Pindah ke step berikutnya setelah delay random
        timeoutId = setTimeout(() => {
          setCurrentStep((prev) => prev + 1);
        }, randomDelay);
      } else {
        // Setelah mencapai langkah terakhir, tunggu sebentar lalu reset
        timeoutId = setTimeout(() => {
          setLoading(false);
          setCurrentStep(0);
          setProgress(0);
          setFormData({
            id: "",
            server: "",
            passwordKey: "",
          });
        }, 3000);
      }
    };

    goToNextStep();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [loading, currentStep]);

  // Update teks loading berdasarkan step
  useEffect(() => {
    if (loading && currentStep < loadingSteps.length) {
      setLoadingText(loadingSteps[currentStep].text);
    } else if (!loading) {
      setLoadingText(""); // Clear loading text when not loading
    }
  }, [currentStep, loading]);

  // Update teks loading berdasarkan step
  useEffect(() => {
    if (loading && currentStep < loadingSteps.length) {
      setLoadingText(loadingSteps[currentStep].text);
    }
  }, [currentStep, loading]);
  // Format waktu loading
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 md:p-8">
      <div className="max-w-md mx-auto">
        {/* Header dengan logo dan judul */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-24 h-24 bg-gradient-to-br from-red-600 to-yellow-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
              <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-yellow-400">ML</span>
              </div>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Mobile Legends</h1>
          <p className="text-xl font-semibold text-red-400">Bypass 2FA</p>
          <p className="text-gray-400 mt-2 text-sm">Two-Factor Authentication Bypass Tool</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-800 rounded-lg animate-pulse">
            <div className="flex items-center justify-center">
              <FiAlertCircle className="text-red-400 mr-2" />
              <span className="text-red-300 font-medium">{error}</span>
            </div>
          </div>
        )}

        {/* Form input */}
        {!loading ? (
          <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700">
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                {/* ID Input */}
                <div>
                  <label className="flex items-center text-sm font-medium mb-2 text-gray-300">
                    <FiUser className="mr-2" />
                    Account ID
                  </label>
                  <input
                    type="text"
                    name="id"
                    value={formData.id}
                    onChange={handleChange}
                    placeholder="Enter your Mobile Legends ID"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-white placeholder-gray-400"
                    required
                  />
                  <p className="text-xs text-gray-400 mt-1">Numbers only</p>
                </div>

                {/* Server Input */}
                <div>
                  <label className="flex items-center text-sm font-medium mb-2 text-gray-300">
                    <FiServer className="mr-2" />
                    Server ID
                  </label>
                  <input
                    type="text"
                    name="server"
                    value={formData.server}
                    onChange={handleChange}
                    placeholder="Enter your server number"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-white placeholder-gray-400"
                    required
                  />
                  <p className="text-xs text-gray-400 mt-1">Numbers only</p>
                </div>

                {/* Password Key Input */}
                <div>
                  <label className="flex items-center text-sm font-medium mb-2 text-gray-300">
                    <FiLock className="mr-2" />
                    Password Key
                  </label>
                  <input
                    type="password"
                    name="passwordKey"
                    value={formData.passwordKey}
                    onChange={handleChange}
                    placeholder="Enter Password Key"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-white placeholder-gray-400"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="button" // Ubah dari "submit" ke "button"
                  onClick={handleSubmit} // Tambahkan onClick handler
                  className="w-full py-3 px-4 bg-gradient-to-r from-red-700 to-red-800 hover:from-red-600 hover:to-red-700 text-white font-bold rounded-lg transition-all duration-300 shadow-lg hover:shadow-red-900/50 flex items-center justify-center">
                  <FiZap className="mr-2" />
                  Start 2FA Bypass Process
                </button>
              </div>
            </form>

            {/* Disclaimer */}
            <div className="mt-8 p-4 bg-gray-900/50 rounded-lg border border-gray-700">
              <p className="text-xs text-gray-400 text-center">Note: Do not share this website otherwise your license will be gone.</p>
            </div>
          </div>
        ) : (
          /* Loading Simulation */
          <div className="bg-gray-800 rounded-xl p-8 shadow-2xl border border-gray-700">
            <div className="text-center">
              {/* Timer dan Status */}
              <div className="flex justify-between items-center mb-6">
                <div className="text-left">
                  <p className="text-sm text-gray-400">Elapsed Time</p>
                  <p className="text-xl font-bold text-yellow-400">{formatTime(loadingTime)}</p>
                </div>

                {/* Spinner */}
                <div className="inline-flex items-center justify-center w-16 h-16">
                  <FiLoader className="w-12 h-12 text-red-500 animate-spin" />
                </div>

                <div className="text-right">
                  <p className="text-sm text-gray-400">Step</p>
                  <p className="text-xl font-bold text-yellow-400">
                    {currentStep + 1}/{loadingSteps.length}
                  </p>
                </div>
              </div>

              {/* Loading Text */}
              <div className="mb-8">
                <h2 className="text-xl font-bold mb-4 text-white flex items-center justify-center">
                  <FiCpu className="mr-2" />
                  Bypass In Progress
                </h2>
                <div className="h-20 flex items-center justify-center p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                  <p className={`text-lg font-medium ${currentStep === loadingSteps.length - 1 ? "text-red-400 animate-pulse" : "text-yellow-400"}`}>{loadingText}</p>
                </div>

                {/* Progress Bar */}
                <div className="mt-6">
                  <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Progress</span>
                    <span>{progress.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
                    <div className="bg-gradient-to-r from-red-600 via-yellow-500 to-red-600 h-3 rounded-full transition-all duration-500" style={{width: `${progress}%`}}></div>
                  </div>
                </div>
              </div>

              {/* Status Indicator */}
              <div className={`p-4 rounded-lg mb-6 ${currentStep === loadingSteps.length - 1 ? "bg-red-900/30 border border-red-800 animate-pulse" : "bg-gray-900/50 border border-gray-700"}`}>
                <div className="flex items-center justify-center">
                  {currentStep === loadingSteps.length - 1 ? (
                    <>
                      <FiAlertCircle className="text-red-400 mr-2" />
                      <span className="text-red-300 font-medium">⚠️ SECURITY BYPASS FAILED ⚠️</span>
                    </>
                  ) : (
                    <>
                      <FiShield className="text-yellow-400 mr-2" />
                      <span className="text-yellow-300 font-medium">Security Bypass in Progress...</span>
                    </>
                  )}
                </div>
              </div>

              {/* Additional Info */}
              <div className="mt-6 text-left bg-gray-900/30 rounded-lg p-4 border border-gray-700">
                <h3 className="text-sm font-bold text-gray-300 mb-3 flex items-center">
                  <FiDatabase className="mr-2" />
                  Process Details:
                </h3>
                <ul className="text-xs text-gray-400 space-y-2">
                  <li className={`flex items-center ${currentStep >= 3 ? "text-yellow-300" : "text-gray-500"}`}>
                    <span className={`w-2 h-2 rounded-full ${currentStep >= 3 ? "bg-yellow-400 animate-pulse" : "bg-gray-600"} mr-2`}></span>
                    Server connection established
                  </li>
                  <li className={`flex items-center ${currentStep >= 6 ? "text-yellow-300" : "text-gray-500"}`}>
                    <span className={`w-2 h-2 rounded-full ${currentStep >= 6 ? "bg-yellow-400 animate-pulse" : "bg-gray-600"} mr-2`}></span>
                    2FA security analysis complete
                  </li>
                  <li className={`flex items-center ${currentStep >= 9 ? "text-yellow-300" : "text-gray-500"}`}>
                    <span className={`w-2 h-2 rounded-full ${currentStep >= 9 ? "bg-yellow-400 animate-pulse" : "bg-gray-600"} mr-2`}></span>
                    Authentication tokens intercepted
                  </li>
                  <li className={`flex items-center ${currentStep >= 12 ? "text-yellow-300" : "text-gray-500"}`}>
                    <span className={`w-2 h-2 rounded-full ${currentStep >= 12 ? "bg-yellow-400 animate-pulse" : "bg-gray-600"} mr-2`}></span>
                    Bypass payload injection
                  </li>
                  <li className={`flex items-center ${currentStep >= 15 ? "text-yellow-300" : "text-gray-500"}`}>
                    <span className={`w-2 h-2 rounded-full ${currentStep >= 15 ? "bg-yellow-400 animate-pulse" : "bg-gray-600"} mr-2`}></span>
                    Final verification stage
                  </li>
                </ul>
              </div>

              {/* Warning Message */}
              <div className="mt-6 p-3 bg-red-900/20 border border-red-800/50 rounded-lg">
                <p className="text-xs text-red-300 text-center">
                  <FiGlobe className="inline mr-1" />
                  Moonton security systems are active. Bypass attempts may be logged.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            <br />
            Mobile Legends is a registered trademark of Moonton.
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
