//D2 JavaScriptD2 file
//Explicit Wait example:
WebDriverWait wait =
    new WebDriverWait(driver, Duration.ofSeconds(10));

wait.until(
    ExpectedConditions.visibilityOfElementLocated(
        By.id("username")
    )
);
