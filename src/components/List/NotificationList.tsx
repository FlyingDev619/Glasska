import { Box } from '@mui/material'
import NotificationListItem from './NotificationListItem'

import AvatarSvg1 from '@/assets/svg/Avatar1.svg'
import AvatarSvg2 from '@/assets/svg/Avatar2.svg'

export default function NotificationList() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2 }}>
      <NotificationListItem
        avatarSvg={AvatarSvg1}
        name='Jason Stathem'
        action='update the order'
        account='PO_FrontStore_#183'
        time='8 minutes ago'
        hasProgress={true}
      />
      <NotificationListItem
        avatarSvg={AvatarSvg2}
        name='Jason Stathem'
        action='update the order'
        account='PO_FrontStore_#183'
        time='8 minutes ago'
      />
    </Box>
  )
}
