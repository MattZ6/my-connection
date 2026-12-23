package dev.zanin.myconnection.wifidetails

import android.content.Context
import android.net.ConnectivityManager
import android.net.wifi.ScanResult
import android.net.wifi.WifiInfo
import android.net.wifi.WifiManager
import android.os.Build
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/**
 * Reads the Wi-Fi details that NetInfo does not share: the signal in dBm,
 * the Wi-Fi standard (Android 11+) and the security type (Android 12+).
 *
 * None of them is location-sensitive, so they are available without the
 * location permission. Everything is read on the device and never leaves it.
 */
class WifiDetailsModule : Module() {
  private val context: Context?
    get() = appContext.reactContext?.applicationContext

  override fun definition() = ModuleDefinition {
    Name("WifiDetails")

    AsyncFunction("getDetailsAsync") {
      val info = currentWifiInfo() ?: return@AsyncFunction null

      mapOf<String, Any?>(
        "rssi" to rssiOf(info),
        "standard" to standardOf(info),
        "security" to securityOf(info),
      )
    }
  }

  /**
   * On Android 12+ the active network's `WifiInfo` is the recommended source.
   * When it is not available (older Android, or a VPN is the active network),
   * falls back to `WifiManager`, the same source NetInfo uses.
   */
  private fun currentWifiInfo(): WifiInfo? {
    val context = context ?: return null

    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
      try {
        val connectivityManager =
          context.getSystemService(ConnectivityManager::class.java)
        val capabilities =
          connectivityManager?.getNetworkCapabilities(connectivityManager.activeNetwork)
        val transportInfo = capabilities?.transportInfo

        if (transportInfo is WifiInfo) {
          return transportInfo
        }
      } catch (error: SecurityException) {
        // Falls back to WifiManager below.
      }
    }

    val wifiManager =
      context.getSystemService(Context.WIFI_SERVICE) as? WifiManager ?: return null

    return try {
      @Suppress("DEPRECATION")
      wifiManager.connectionInfo
    } catch (error: SecurityException) {
      null
    }
  }

  /** The signal in dBm, or null when Android reports an invalid value. */
  private fun rssiOf(info: WifiInfo): Int? = info.rssi.takeIf { it in MIN_RSSI..-1 }

  private fun standardOf(info: WifiInfo): String? {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) {
      return null
    }

    return when (info.wifiStandard) {
      ScanResult.WIFI_STANDARD_LEGACY -> "legacy"
      ScanResult.WIFI_STANDARD_11N -> "11n"
      ScanResult.WIFI_STANDARD_11AC -> "11ac"
      ScanResult.WIFI_STANDARD_11AX -> "11ax"
      ScanResult.WIFI_STANDARD_11AD -> "11ad"
      ScanResult.WIFI_STANDARD_11BE -> "11be"
      else -> null
    }
  }

  /**
   * Android reports WPA and WPA2 as the same type (PSK), so they stay
   * together here too.
   */
  private fun securityOf(info: WifiInfo): String? {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) {
      return null
    }

    return when (info.currentSecurityType) {
      WifiInfo.SECURITY_TYPE_OPEN -> "open"
      WifiInfo.SECURITY_TYPE_OWE -> "owe"
      WifiInfo.SECURITY_TYPE_WEP -> "wep"
      WifiInfo.SECURITY_TYPE_PSK -> "wpa_wpa2"
      WifiInfo.SECURITY_TYPE_SAE -> "wpa3"
      WifiInfo.SECURITY_TYPE_EAP -> "wpa_wpa2_enterprise"
      WifiInfo.SECURITY_TYPE_EAP_WPA3_ENTERPRISE,
      WifiInfo.SECURITY_TYPE_EAP_WPA3_ENTERPRISE_192_BIT -> "wpa3_enterprise"
      WifiInfo.SECURITY_TYPE_PASSPOINT_R1_R2,
      WifiInfo.SECURITY_TYPE_PASSPOINT_R3 -> "passpoint"
      WifiInfo.SECURITY_TYPE_WAPI_PSK,
      WifiInfo.SECURITY_TYPE_WAPI_CERT -> "wapi"
      WifiInfo.SECURITY_TYPE_DPP -> "dpp"
      WifiInfo.SECURITY_TYPE_UNKNOWN -> null
      else -> "other"
    }
  }

  private companion object {
    /** Android reports -127 (`WifiInfo.INVALID_RSSI`) when there is no signal. */
    const val MIN_RSSI = -126
  }
}
