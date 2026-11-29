import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { userRole } from '../roles/roles.now'

/** BMR field ACLs */
Acl({
    $id: Now.ID['fit-profile-bmr-read-acl'],
    type: 'record',
    table: 'x_1137390_make_me_fit_profile',
    field: 'bmr',
    operation: 'read',
    roles: [userRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['fit-profile-bmr-write-acl'],
    type: 'record',
    table: 'x_1137390_make_me_fit_profile',
    field: 'bmr',
    operation: 'write',
    adminOverrides: false,
    script: `answer = false;`,
})

/** Maintenance Calories field ACLs */
Acl({
    $id: Now.ID['fit-profile-maint-cal-read-acl'],
    type: 'record',
    table: 'x_1137390_make_me_fit_profile',
    field: 'maintenance_calories',
    operation: 'read',
    roles: [userRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['fit-profile-maint-cal-write-acl'],
    type: 'record',
    table: 'x_1137390_make_me_fit_profile',
    field: 'maintenance_calories',
    operation: 'write',
    adminOverrides: false,
    script: `answer = false;`,
})

/** Target Calories field ACLs */
Acl({
    $id: Now.ID['fit-profile-target-cal-read-acl'],
    type: 'record',
    table: 'x_1137390_make_me_fit_profile',
    field: 'target_calories',
    operation: 'read',
    roles: [userRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['fit-profile-target-cal-write-acl'],
    type: 'record',
    table: 'x_1137390_make_me_fit_profile',
    field: 'target_calories',
    operation: 'write',
    adminOverrides: false,
    script: `answer = false;`,
})
