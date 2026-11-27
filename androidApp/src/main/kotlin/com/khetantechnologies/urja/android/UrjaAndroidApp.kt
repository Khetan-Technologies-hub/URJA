package com.khetantechnologies.urja.android

import androidx.compose.runtime.Composable
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.khetantechnologies.urja.android.ui.UrjaHomeScreen
import com.khetantechnologies.urja.android.ui.theme.UrjaTheme

@Composable
fun UrjaAndroidApp() {
    UrjaTheme {
        val navController = rememberNavController()
        NavHost(
            navController = navController,
            startDestination = "home",
        ) {
            composable("home") {
                UrjaHomeScreen()
            }
        }
    }
}
