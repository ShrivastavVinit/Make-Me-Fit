import { Role } from '@servicenow/sdk/core'

export const userRole = Role({
    name: 'x_1137390_make_me.user',
    description: 'End user of Make Me Fit',
})

export const adminRole = Role({
    name: 'x_1137390_make_me.admin',
    description: 'Administrator of Make Me Fit',
    containsRoles: [userRole],
})
