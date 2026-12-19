//D5TypeScript.ts files
WebDriverWait wait = new WebDriverWait(
    driver, Duration.ofSeconds(10)
);

WebElement element = wait.until(
    ExpectedConditions.elementToBeClickable(
        By.id("submit")
    )
);




