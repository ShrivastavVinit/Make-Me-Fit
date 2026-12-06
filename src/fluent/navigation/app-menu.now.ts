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
        title: 'Create your Plan',
        application: applicationMenu,
        link_type: 'DIRECT',
        query: 'x_1137390_make_me_make_me_fit.do',
        roles: ['x_1137390_make_me.user'],
        active: true,
        order: 100,
        hint: 'This is the link to the UI Page',
        mobile_title: 'Create your Plan',
        mobile_view_name: 'Mobile',
        override_menu_roles: false,
        require_confirmation: true,
        sys_domain: 'global',
        sys_domain_path: '/',
        uncancelable: false,
        window_name: 'Transformation Portal',
    },
})
