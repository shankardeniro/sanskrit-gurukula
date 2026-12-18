package com.sanskritgurukula.app

import android.annotation.SuppressLint
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        WindowCompat.setDecorFitsSystemWindows(window, true)
        applySystemBarTheme(isDark = false, hexColor = "#F3EEE6")

        webView = WebView(this)
        webView.setBackgroundColor(Color.parseColor("#F3EEE6"))
        setContentView(webView)

        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            mediaPlaybackRequiresUserGesture = false
            allowFileAccess = false
            allowContentAccess = false
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            useWideViewPort = true
            loadWithOverviewMode = true
        }

        webView.addJavascriptInterface(AndroidThemeBridge(), "AndroidBridge")
        webView.webChromeClient = WebChromeClient()
        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
            }

            override fun shouldOverrideUrlLoading(
                view: WebView,
                request: WebResourceRequest
            ): Boolean {
                val url = request.url
                val host = url.host?.lowercase() ?: ""
                val isAppAsset = host == "appassets.androidplatform.net"
                val isSubframe = !request.isForMainFrame
                val isTrustedEmbed = host.endsWith("youtube.com") ||
                    host.endsWith("youtube-nocookie.com") ||
                    host == "youtu.be" ||
                    host.endsWith("googlevideo.com")

                if (isAppAsset || (isSubframe && isTrustedEmbed)) {
                    return false
                }

                if (url.scheme == "http" || url.scheme == "https") {
                    startActivity(Intent(Intent.ACTION_VIEW, url))
                    return true
                }
                return false
            }
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack()) {
                    webView.goBack()
                } else {
                    isEnabled = false
                    onBackPressedDispatcher.onBackPressed()
                }
            }
        })

        if (savedInstanceState == null) {
            webView.loadUrl("https://appassets.androidplatform.net/assets/www/index.html")
        } else {
            webView.restoreState(savedInstanceState)
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        webView.saveState(outState)
    }

    override fun onDestroy() {
        webView.removeJavascriptInterface("AndroidBridge")
        webView.destroy()
        super.onDestroy()
    }

    private fun applySystemBarTheme(isDark: Boolean, hexColor: String) {
        val colorInt = runCatching { Color.parseColor(hexColor) }
            .getOrDefault(if (isDark) Color.parseColor("#110F0D") else Color.parseColor("#F3EEE6"))
        @Suppress("DEPRECATION")
        window.statusBarColor = colorInt
        @Suppress("DEPRECATION")
        window.navigationBarColor = colorInt
        val controller = WindowInsetsControllerCompat(window, window.decorView)
        controller.isAppearanceLightStatusBars = !isDark
        controller.isAppearanceLightNavigationBars = !isDark
    }

    inner class AndroidThemeBridge {
        @JavascriptInterface
        fun onThemeChanged(isDark: Boolean, hexColor: String) {
            runOnUiThread {
                applySystemBarTheme(isDark, hexColor)
                val bg = runCatching { Color.parseColor(hexColor) }
                    .getOrDefault(if (isDark) Color.parseColor("#110F0D") else Color.parseColor("#F3EEE6"))
                webView.setBackgroundColor(bg)
            }
        }
    }
}
