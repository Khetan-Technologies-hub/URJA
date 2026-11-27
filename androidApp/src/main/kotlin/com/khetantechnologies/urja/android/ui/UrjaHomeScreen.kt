package com.khetantechnologies.urja.android.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Card
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import com.khetantechnologies.urja.android.ui.theme.UrjaSpacing

private data class Era(
    val name: String,
    val description: String,
)

private val eras = listOf(
    Era("AADI", "The Origin"),
    Era("VIRASAT", "The Legacy"),
    Era("UDAAN", "The Transformation"),
    Era("VIJAY", "The Future"),
)

@Composable
internal fun UrjaHomeScreen() {
    Scaffold { contentPadding ->
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .testTag("era-list")
                .padding(contentPadding),
            contentPadding = PaddingValues(
                horizontal = UrjaSpacing.large,
                vertical = UrjaSpacing.extraLarge,
            ),
            verticalArrangement = Arrangement.spacedBy(UrjaSpacing.medium),
        ) {
            item {
                Column(verticalArrangement = Arrangement.spacedBy(UrjaSpacing.small)) {
                    Text(
                        text = "URJA 2027",
                        style = MaterialTheme.typography.headlineMedium,
                    )
                    Text(
                        text = "One journey across four eras.",
                        style = MaterialTheme.typography.bodyLarge,
                    )
                }
            }
            items(eras) { era ->
                Card(modifier = Modifier.fillMaxWidth()) {
                    Column(
                        modifier = Modifier.padding(UrjaSpacing.medium),
                        verticalArrangement = Arrangement.spacedBy(UrjaSpacing.extraSmall),
                    ) {
                        Text(
                            text = era.name,
                            style = MaterialTheme.typography.titleMedium,
                        )
                        Text(
                            text = era.description,
                            style = MaterialTheme.typography.bodyMedium,
                        )
                    }
                }
            }
        }
    }
}
