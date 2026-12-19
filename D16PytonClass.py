#D11PythonClass.py 
#add files
#python
xpath = f"//tr[td[normalize-space()='{name}']]/td[3]"
status = driver.find_element(By.XPATH, xpath).text
