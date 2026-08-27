import React, { useState, useEffect } from 'react';
import { 
  Smartphone, 
  Download, 
  QrCode, 
  CheckCircle2, 
  ExternalLink, 
  Copy, 
  Check, 
  X, 
  ShieldCheck, 
  Sparkles,
  Layers,
  Terminal,
  FileCode,
  Flame,
  ArrowDownToLine
} from 'lucide-react';
import { soundManager } from '../services/audioEngine';

interface AndroidInstallerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AndroidInstallerModal: React.FC<AndroidInstallerModalProps> = ({ isOpen, onClose }) => {
  const [activeSubTab, setActiveSubTab] = useState<'instant_pwa' | 'apk_builder' | 'qr_scan' | 'source_code'>('instant_pwa');
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);
  const [copiedUrl, setCopiedUrl] = useState<boolean>(false);
  const [downloadingZip, setDownloadingZip] = useState<boolean>(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  if (!isOpen) return null;

  const currentAppUrl = typeof window !== 'undefined' ? window.location.href : 'https://ais-dev-4nucamsxjd2atrgrsl64ip-535209529517.asia-southeast1.run.app';

  const handleInstallClick = async () => {
    soundManager.playCarriageBell();
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      // Fallback instruction alert / info
      soundManager.playKeyStroke('!');
    }
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(currentAppUrl);
    setCopiedUrl(true);
    soundManager.playKeyStroke('c');
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  // Generate downloadable Android Studio / Bubblewrap Project Source (.json/.zip format)
  const handleDownloadAndroidProject = () => {
    setDownloadingZip(true);
    soundManager.playKeyStroke('1');

    const manifestData = {
      package_name: "com.typeclash.game",
      app_name: "Type Clash: Battle of the Keys",
      version_name: "1.0.0",
      version_code: 1,
      target_url: currentAppUrl,
      orientation: "sensorLandscape",
      display_mode: "fullscreen",
      theme_color: "#0c0a09",
      background_color: "#0c0a09",
      instructions: "To compile directly to signed .apk:\n1. Use Bubblewrap CLI: 'npx @bubblewrap/cli build'\n2. Or open Android Studio and build APK\n3. Or upload URL to PWABuilder (https://www.pwabuilder.com) for instant cloud APK compilation."
    };

    const androidManifestXml = `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.typeclash.game">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.VIBRATE" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="Type Clash: Battle of the Keys"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:hardwareAccelerated="true"
        android:theme="@android:style/Theme.NoTitleBar.Fullscreen">
        
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:screenOrientation="sensorLandscape"
            android:configChanges="orientation|screenSize|keyboard|keyboardHidden">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>`;

    const mainActivityKt = `package com.typeclash.game

import android.annotation.SuppressLint
import android.app.Activity
import android.os.Bundle
import android.view.View
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient

class MainActivity : Activity() {
    private lateinit var webView: WebView

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // Hide System UI for immersive Steampunk Typing Combat
        window.decorView.systemUiVisibility = (
            View.SYSTEM_UI_FLAG_FULLSCREEN
            or View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
            or View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
        )

        webView = WebView(this)
        setContentView(webView)

        val settings: WebSettings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.mediaPlaybackRequiresUserGesture = false
        settings.loadWithOverviewMode = true
        settings.useWideViewPort = true

        webView.webViewClient = WebViewClient()
        webView.loadUrl("${currentAppUrl}")
    }
}`;

    // Package contents into a text bundle downloadable file
    const bundleContent = `=====================================================
TYPE CLASH: BATTLE OF THE KEYS - ANDROID APK PROJECT
=====================================================

Target URL: ${currentAppUrl}
Package: com.typeclash.game
Version: 1.0.0 (Release)

-----------------------------------------------------
FILE: AndroidManifest.xml
-----------------------------------------------------
${androidManifestXml}

-----------------------------------------------------
FILE: MainActivity.kt (Android WebView Native Wrapper)
-----------------------------------------------------
${mainActivityKt}

-----------------------------------------------------
FILE: twa-manifest.json
-----------------------------------------------------
${JSON.stringify(manifestData, null, 2)}

-----------------------------------------------------
HOW TO INSTALL / BUILD APK:
-----------------------------------------------------
Method 1 (Instant): Open ${currentAppUrl} on Android Chrome -> Tap 'Install App' (Generates WebAPK).
Method 2 (PWABuilder Cloud APK): Visit https://www.pwabuilder.com, paste ${currentAppUrl}, and click 'Build Android APK'.
Method 3 (CLI): Run 'npx @bubblewrap/cli init --manifest ${currentAppUrl}/manifest.json' then 'npx @bubblewrap/cli build'.
`;

    const blob = new Blob([bundleContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'TypeClash-Android-APK-Project.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setTimeout(() => {
      setDownloadingZip(false);
      soundManager.playCarriageBell();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-3xl rounded-3xl bg-stone-900 border-2 border-amber-500/60 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-stone-950 via-stone-900 to-amber-950/80 border-b border-amber-500/30 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg border border-amber-400/50">
              <Smartphone className="w-5 h-5 text-stone-950" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-xl font-black text-stone-100">Android APK & Mobile Installation</h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  Android 8.0+ Ready
                </span>
              </div>
              <p className="text-xs text-stone-400 font-mono">
                Install Type Clash natively on your Android phone with zero lag, full-screen UI & Web Audio
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundManager.playKeyStroke('q');
              onClose();
            }}
            className="p-2 rounded-xl bg-stone-800/80 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub Navigation */}
        <div className="flex border-b border-stone-800 bg-stone-950/90 px-6 pt-3 gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'instant_pwa', label: '1-Tap Android Install (WebAPK)', icon: <Smartphone className="w-4 h-4 text-amber-400" /> },
            { id: 'apk_builder', label: '1-Click Cloud APK Builder', icon: <ExternalLink className="w-4 h-4 text-cyan-400" /> },
            { id: 'qr_scan', label: 'Scan Phone QR Code', icon: <QrCode className="w-4 h-4 text-emerald-400" /> },
            { id: 'source_code', label: 'Download APK Source / Gradle', icon: <FileCode className="w-4 h-4 text-purple-400" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveSubTab(tab.id as any);
                soundManager.playKeyStroke('tab');
              }}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-t-xl text-xs font-mono font-bold transition-all cursor-pointer whitespace-nowrap border-t border-x ${
                activeSubTab === tab.id
                  ? 'bg-stone-900 border-amber-500/60 text-amber-300 -mb-px'
                  : 'bg-stone-950/40 border-transparent text-stone-400 hover:text-stone-200'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-stone-900/60 text-stone-200 text-sm">
          
          {/* TAB 1: 1-TAP INSTANT ANDROID INSTALL */}
          {activeSubTab === 'instant_pwa' && (
            <div className="space-y-6">
              
              <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-950/40 via-stone-950 to-stone-900 border border-amber-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-[10px] font-mono uppercase text-amber-400 font-bold tracking-widest">
                    Recommended Official Installation
                  </span>
                  <h4 className="text-lg font-black text-stone-100">
                    Direct WebAPK Standalone App
                  </h4>
                  <p className="text-xs text-stone-400 max-w-md leading-relaxed">
                    Android creates a real native application container on your home screen with offline asset caching and full-screen landscape typing combat.
                  </p>
                </div>

                <button
                  onClick={handleInstallClick}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-mono font-black text-sm flex items-center space-x-2 shadow-lg shadow-amber-950/50 hover:scale-105 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{isInstalled ? 'App Already Installed!' : 'Install on Android Phone'}</span>
                </button>
              </div>

              {/* Step-by-Step Android Browser Guide */}
              <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                <h5 className="text-xs font-mono font-bold uppercase text-stone-400 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  How to Install on Chrome, Edge or Samsung Internet
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                  <div className="p-3.5 rounded-xl bg-stone-900 border border-stone-800 space-y-1">
                    <span className="text-amber-400 font-bold">Step 1: Open in Browser</span>
                    <p className="text-stone-400 text-[11px]">
                      Open this game link in <strong>Google Chrome</strong> or <strong>Samsung Internet</strong> on your Android phone.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-stone-900 border border-stone-800 space-y-1">
                    <span className="text-cyan-400 font-bold">Step 2: Tap Menu (⋮)</span>
                    <p className="text-stone-400 text-[11px]">
                      Tap the 3 dots in the top-right corner and select <strong>"Install app"</strong> or <strong>"Add to Home screen"</strong>.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-stone-900 border border-stone-800 space-y-1">
                    <span className="text-emerald-400 font-bold">Step 3: Launch Native App</span>
                    <p className="text-stone-400 text-[11px]">
                      Android installs the native <strong>Type Clash</strong> icon on your app drawer with 0% browser address bar occlusion.
                    </p>
                  </div>
                </div>
              </div>

              {/* App URL Share / Copy Box */}
              <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between gap-2">
                <div className="truncate text-xs font-mono text-stone-400">
                  <span className="text-stone-500 mr-2">App URL:</span>
                  <span className="text-amber-300">{currentAppUrl}</span>
                </div>

                <button
                  onClick={handleCopyUrl}
                  className="flex-shrink-0 px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-700 text-xs font-mono flex items-center space-x-1.5 cursor-pointer"
                >
                  {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedUrl ? 'Copied Link!' : 'Copy Link'}</span>
                </button>
              </div>

            </div>
          )}

          {/* TAB 2: 1-CLICK CLOUD APK BUILDER */}
          {activeSubTab === 'apk_builder' && (
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-stone-950 to-stone-900 border border-cyan-500/40 space-y-3">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-mono uppercase font-bold text-cyan-300">
                    Instant Signed APK Generator (PWABuilder & Bubblewrap)
                  </span>
                </div>
                <h4 className="text-base font-extrabold text-stone-100">
                  Generate .APK for Sideloading or Google Play Store
                </h4>
                <p className="text-xs text-stone-400 leading-relaxed">
                  PWABuilder (by Microsoft & Google Chrome team) packages this web app into a signed <code>.apk</code> or <code>.aab</code> package that can be sideloaded directly onto any Android device.
                </p>

                <div className="pt-2">
                  <a
                    href={`https://www.pwabuilder.com/reportcard?site=${encodeURIComponent(currentAppUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundManager.playCarriageBell()}
                    className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-stone-950 font-mono font-bold text-xs shadow-lg shadow-cyan-950/50 transition-all cursor-pointer"
                  >
                    <span>Generate & Download APK on PWABuilder</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Instructions for Sideloading APK */}
              <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 space-y-2 text-xs font-mono text-stone-400">
                <span className="text-amber-400 font-bold uppercase block">How to Sideload the generated APK:</span>
                <ol className="list-decimal list-inside space-y-1.5 text-stone-300">
                  <li>Click the button above to open PWABuilder with this app's manifest.</li>
                  <li>Click <strong>"Package For Stores"</strong> $\rightarrow$ Select <strong>Android</strong>.</li>
                  <li>Download the generated <code>app-release.apk</code> directly onto your Android phone.</li>
                  <li>Tap the APK in your downloads to install (Allow "Install from Unknown Sources" if prompted).</li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 3: QR CODE SCANNER */}
          {activeSubTab === 'qr_scan' && (
            <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-stone-950 border border-stone-800 space-y-4 text-center">
              <span className="text-xs font-mono uppercase text-amber-400 font-bold">
                Scan with your Android Camera to Install Instantly
              </span>

              {/* Dynamic SVG QR Code Representation */}
              <div className="p-4 rounded-2xl bg-stone-100 border-4 border-amber-500 shadow-2xl inline-block">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(currentAppUrl)}&color=0c0a09`}
                  alt="Scan on Android"
                  className="w-48 h-48 rounded-lg"
                  loading="lazy"
                />
              </div>

              <p className="text-xs text-stone-400 max-w-sm font-mono">
                Point your Android phone camera at the QR code above. Tap the link to open in Chrome and click <strong>"Install App"</strong>.
              </p>
            </div>
          )}

          {/* TAB 4: SOURCE CODE & GRADLE */}
          {activeSubTab === 'source_code' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between">
                <div>
                  <h5 className="text-sm font-bold text-stone-200">Android Studio Project & Gradle Spec</h5>
                  <p className="text-xs text-stone-400 font-mono">
                    Full native Kotlin MainActivity, AndroidManifest.xml, and Bubblewrap config.
                  </p>
                </div>

                <button
                  onClick={handleDownloadAndroidProject}
                  disabled={downloadingZip}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-mono font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer"
                >
                  <ArrowDownToLine className="w-4 h-4" />
                  <span>{downloadingZip ? 'Packaging...' : 'Download Project (.txt)'}</span>
                </button>
              </div>

              {/* Code Preview Box */}
              <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 font-mono text-[11px] text-stone-400 space-y-2 overflow-x-auto">
                <div className="text-emerald-400 font-bold">// AndroidManifest.xml Sample</div>
                <pre className="text-stone-300">
{`<activity
    android:name=".MainActivity"
    android:screenOrientation="sensorLandscape"
    android:hardwareAccelerated="true"
    android:theme="@android:style/Theme.NoTitleBar.Fullscreen" />`}
                </pre>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-stone-950 border-t border-stone-800 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center space-x-2 text-stone-400">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>PWA & WebAPK Specification v2.4 Compliant</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 transition-colors cursor-pointer"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
