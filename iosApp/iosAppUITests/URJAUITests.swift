import XCTest

final class URJAUITests: XCTestCase {
    func testHomeShowsFourErasAndOpensEraDetail() {
        let app = XCUIApplication()
        app.launch()

        XCTAssertTrue(app.staticTexts["home-title"].waitForExistence(timeout: 5))

        for era in ["AADI", "VIRASAT", "UDAAN", "VIJAY"] {
            XCTAssertTrue(app.buttons["era-\(era)"].exists, "Missing era card: \(era)")
        }

        app.buttons["era-AADI"].tap()
        XCTAssertTrue(app.navigationBars["AADI"].waitForExistence(timeout: 5))
        XCTAssertTrue(app.staticTexts["The Origin"].exists)
    }
}
