import SwiftUI

struct ContentView: View {
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: URJASpacing.large) {
                    VStack(alignment: .leading, spacing: URJASpacing.small) {
                        Text("URJA 2027")
                            .font(.largeTitle.weight(.bold))
                            .foregroundStyle(URJAColor.primaryText)
                            .accessibilityIdentifier("home-title")

                        Text("One journey across four eras.")
                            .font(.body)
                            .foregroundStyle(URJAColor.secondaryText)
                    }

                    VStack(spacing: URJASpacing.medium) {
                        ForEach(URJAEra.allCases) { era in
                            NavigationLink(value: era) {
                                EraCard(era: era)
                            }
                            .buttonStyle(.plain)
                            .accessibilityIdentifier("era-\(era.id)")
                        }
                    }
                }
                .padding(URJASpacing.large)
                .frame(maxWidth: 640, alignment: .leading)
                .frame(maxWidth: .infinity, alignment: .top)
            }
            .background(URJAColor.background.ignoresSafeArea())
            .navigationTitle("Home")
            .navigationBarTitleDisplayMode(.inline)
            .navigationDestination(for: URJAEra.self) { era in
                EraDetailView(era: era)
            }
        }
        .tint(URJAColor.accent)
    }
}

private struct EraCard: View {
    let era: URJAEra

    var body: some View {
        HStack(spacing: URJASpacing.medium) {
            VStack(alignment: .leading, spacing: URJASpacing.extraSmall) {
                Text(era.rawValue)
                    .font(.title3.weight(.semibold))
                    .foregroundStyle(URJAColor.primaryText)

                Text(era.subtitle)
                    .font(.body)
                    .foregroundStyle(URJAColor.secondaryText)
            }

            Spacer(minLength: URJASpacing.small)

            Image(systemName: "chevron.right")
                .font(.subheadline.weight(.semibold))
                .foregroundStyle(URJAColor.secondaryText)
                .accessibilityHidden(true)
        }
        .padding(URJASpacing.large)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(URJAColor.card, in: RoundedRectangle(cornerRadius: URJASpacing.cornerRadius))
        .overlay {
            RoundedRectangle(cornerRadius: URJASpacing.cornerRadius)
                .strokeBorder(URJAColor.border, lineWidth: 1)
        }
        .contentShape(RoundedRectangle(cornerRadius: URJASpacing.cornerRadius))
    }
}

private struct EraDetailView: View {
    let era: URJAEra

    var body: some View {
        VStack(alignment: .leading, spacing: URJASpacing.medium) {
            Text(era.rawValue)
                .font(.largeTitle.weight(.bold))
                .foregroundStyle(URJAColor.primaryText)

            Text(era.subtitle)
                .font(.title2)
                .foregroundStyle(URJAColor.secondaryText)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .padding(URJASpacing.large)
        .background(URJAColor.background.ignoresSafeArea())
        .navigationTitle(era.rawValue)
        .navigationBarTitleDisplayMode(.inline)
        .accessibilityIdentifier("era-detail-\(era.id)")
    }
}

private enum URJAEra: String, CaseIterable, Identifiable, Hashable {
    case aadi = "AADI"
    case virasat = "VIRASAT"
    case udaan = "UDAAN"
    case vijay = "VIJAY"

    var id: String { rawValue }

    var subtitle: String {
        switch self {
        case .aadi: "The Origin"
        case .virasat: "The Legacy"
        case .udaan: "The Transformation"
        case .vijay: "The Future"
        }
    }
}
