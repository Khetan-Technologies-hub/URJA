package com.khetantechnologies.urja.android

import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.junit4.v2.createComposeRule
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performScrollToNode
import org.junit.Rule
import org.junit.Test

class UrjaAndroidAppTest {
    @get:Rule
    val composeRule = createComposeRule()

    @Test
    fun homeShowsAllFourEras() {
        composeRule.setContent {
            UrjaAndroidApp()
        }

        composeRule.onNodeWithText("URJA 2027").assertIsDisplayed()
        listOf("AADI", "VIRASAT", "UDAAN", "VIJAY").forEach { era ->
            composeRule.onNodeWithTag("era-list").performScrollToNode(hasText(era))
            composeRule.onNodeWithText(era).assertIsDisplayed()
        }
    }
}
