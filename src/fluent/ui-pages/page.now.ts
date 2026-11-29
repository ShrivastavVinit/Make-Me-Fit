import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import page from '../../client/index.html'

export const make_me_fit_page = UiPage({
    $id: Now.ID['make-me-fit-page'],
    endpoint: 'x_1137390_make_me_make_me_fit.do',
    html: page,
    direct: true,
})
