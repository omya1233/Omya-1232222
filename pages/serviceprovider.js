

export class ServiceProvider{


    /**
   * @param {import('@playwright/test').Page} page    
   * 
   */ 

    constructor(page){

        this.page=page
        this.serviceprovider=page.getByText('Service Provider',{exact:true}).nth(0)
        this.serviceprovider1=page.getByText('Service Provider',{exact:true}).nth(1)
       this.serviceprovider2 = page.locator('.ant-btn.ant-btn-primary.ant-btn-color-primary.ant-btn-variant-solid');      
       this.legalname=page.locator('#legalName')
        this.displayName=page.locator('#displayName')
        this.addressType = page.locator('.ant-select-selection-overflow').first();
        this.businessadress = page.getByTitle('Business Address');
        this.businessaddressLine1=page.locator('#businessAddress_addressLine1')
        this.businessaddressLine2=page.locator('#businessAddress_addressLine2')
        this.country = page.locator('.ant-form-item', { hasText: 'Country' }).locator('.ant-select-selector');
        this.selectcountry=page.locator('.ant-select-dropdown:visible .ant-select-item-option-content', { hasText: /^India$/ });
       this.dropdownList = page.locator('.ant-select-dropdown:visible .rc-virtual-list-holder');
        this.state=page.locator('#businessAddress_state').last()
        this.selectstate=page.getByText('Rajasthan').last()
        this.postalcode=page.getByPlaceholder('Enter postal code')
        this.consttitype=page.getByPlaceholder('Enter constitution type')
        this.legalID1=page.getByPlaceholder('Enter legal ID 1')
        this.legalID2=page.getByPlaceholder('Enter legal ID 2')
        this.date=page.locator('#dateOfIncorporation').last()
        this.selectdate=page.locator('[title="2026-12-23"]')
        this.website=page.getByPlaceholder('Enter website URL')
        this.protocol = page.locator('.ant-form-item', { hasText: 'Protocol Type' }).locator('.ant-select-selector');
        this.selectprotocol=page.locator('[title="HTTP"]')
        this.primaryname=page.locator('#primaryContactDetails_name')
        this.mobile=page.getByPlaceholder('Enter primary contact mobile')
        this.mail=page.getByPlaceholder('Enter primary contact email')
        this.submit=page.locator('[type="submit"]')





    }


async selectsp(){

    await this.serviceprovider.click()
    await this.serviceprovider1.click()
    await this.serviceprovider2.click()

}

async addServiceProvidrer(legalName,displayName1,address1,address2,postalcode,consttitype,legalID1,legalID2,website,primaryname,mobile,mail){

    await this.legalname.fill(legalName)
    await this.displayName.fill(displayName1)
    await this.addressType.click()
    await this.businessadress.click()
    await this.businessaddressLine1.fill(address1)
    await this.businessaddressLine2.fill(address2)
    await this.country.click()
// Scroll down until "India" is visible in the DOM
     while (!(await this.selectcountry.isVisible())) {
      await this.dropdownList.evaluate((el) => (el.scrollTop += 300));
    }
    await this.selectcountry.click()
    await this.state.click()
    await this.selectstate.click()
    await this.postalcode.fill(String(postalcode))
    await this.consttitype.fill(consttitype)
    await this.legalID1.fill(String(legalID1))
    await this.legalID2.fill(String(legalID2))
    await this.date.click()
    await this.selectdate.click()
    await this.website.fill(website)
    await this.protocol.click()
    await this.selectprotocol.click()
    await this.primaryname.fill(primaryname)
    await this.mobile.fill(String(mobile))
    await this.mail.fill(mail)

}
}