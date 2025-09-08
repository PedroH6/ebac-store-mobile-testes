import { $ } from '@wdio/globals'


class HomePage  {
    async openMenu(menu) {
        await $(`~${menu}`).click();
    }
}

export default new HomePage();
