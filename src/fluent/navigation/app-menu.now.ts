import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { userRole } from '../roles/roles.now'

const applicationMenu = ApplicationMenu({
    $id: Now.ID['make-me-fit-app-menu'],
    title: 'Make Me Fit',
    roles: [userRole],
    active: true,
})

Record({
    $id: Now.ID['make-me-fit-module'],
    table: 'sys_app_module',
    data: {
        title: 'Make Me Fit',
        application: applicationMenu,
        link_type: 'DIRECT',
        query: 'x_1137390_make_me_make_me_fit.do',
        roles: ['x_1137390_make_me.user'],
        active: true,
        order: 100,
    },
})
