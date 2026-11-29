import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { userRole, adminRole } from '../roles/roles.now'

Acl({
    $id: Now.ID['fit-profile-create-acl'],
    type: 'record',
    table: 'x_1137390_make_me_fit_profile',
    operation: 'create',
    roles: [userRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['fit-profile-read-acl'],
    type: 'record',
    table: 'x_1137390_make_me_fit_profile',
    operation: 'read',
    roles: [userRole],
    adminOverrides: true,
    script: `answer = (current.user == gs.getUserID());`,
})

Acl({
    $id: Now.ID['fit-profile-write-acl'],
    type: 'record',
    table: 'x_1137390_make_me_fit_profile',
    operation: 'write',
    roles: [userRole],
    adminOverrides: true,
    script: `answer = (current.user == gs.getUserID());`,
})

Acl({
    $id: Now.ID['fit-profile-delete-acl'],
    type: 'record',
    table: 'x_1137390_make_me_fit_profile',
    operation: 'delete',
    roles: [adminRole],
    adminOverrides: true,
})
