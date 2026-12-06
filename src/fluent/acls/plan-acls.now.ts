import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { userRole, adminRole } from '../roles/roles.now'

// ── Diet Plan ACLs ──

Acl({
    $id: Now.ID['diet-plan-create-acl'],
    type: 'record',
    table: 'x_1137390_make_me_diet_plan',
    operation: 'create',
    roles: [userRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['diet-plan-read-acl'],
    type: 'record',
    table: 'x_1137390_make_me_diet_plan',
    operation: 'read',
    roles: [userRole],
    adminOverrides: true,
    script: `answer = (current.fitness_profile.user == gs.getUserID());`,
})

Acl({
    $id: Now.ID['diet-plan-write-acl'],
    type: 'record',
    table: 'x_1137390_make_me_diet_plan',
    operation: 'write',
    roles: [userRole],
    adminOverrides: true,
    script: `answer = (current.fitness_profile.user == gs.getUserID());`,
})

Acl({
    $id: Now.ID['diet-plan-delete-acl'],
    type: 'record',
    table: 'x_1137390_make_me_diet_plan',
    operation: 'delete',
    roles: [adminRole],
    adminOverrides: true,
})

// ── Workout Plan ACLs ──

Acl({
    $id: Now.ID['wk-plan-create-acl'],
    type: 'record',
    table: 'x_1137390_make_me_wk_plan',
    operation: 'create',
    roles: [userRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['wk-plan-read-acl'],
    type: 'record',
    table: 'x_1137390_make_me_wk_plan',
    operation: 'read',
    roles: [userRole],
    adminOverrides: true,
    script: `answer = (current.fitness_profile.user == gs.getUserID());`,
})

Acl({
    $id: Now.ID['wk-plan-write-acl'],
    type: 'record',
    table: 'x_1137390_make_me_wk_plan',
    operation: 'write',
    roles: [userRole],
    adminOverrides: true,
    script: `answer = (current.fitness_profile.user == gs.getUserID());`,
})

Acl({
    $id: Now.ID['wk-plan-delete-acl'],
    type: 'record',
    table: 'x_1137390_make_me_wk_plan',
    operation: 'delete',
    roles: [adminRole],
    adminOverrides: true,
})
