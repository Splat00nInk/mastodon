import { FormattedMessage } from 'react-intl';

import { StatusReactActiveIcon } from '@/flavours/glitch/components/status/icons';
import type { NotificationGroupReaction } from 'flavours/glitch/models/notification_group';

import type { LabelRenderer } from './notification_group_with_status';
import { NotificationGroupWithStatus } from './notification_group_with_status';

export const reactionLabel: LabelRenderer = (displayedName, total) => {
  if (total === 1)
    return (
      <FormattedMessage
        id='notification.reaction'
        defaultMessage='{name} reacted to your post'
        values={{ name: displayedName }}
      />
    );

  return (
    <FormattedMessage
      id='notification.reaction.name_and_others'
      defaultMessage='{name} and {count, plural, one {# other} other {# others}} reacted to your post'
      values={{
        name: displayedName,
        count: total - 1,
      }}
    />
  );
};

export const NotificationReaction: React.FC<{
  notification: NotificationGroupReaction;
  unread: boolean;
}> = ({ notification, unread }) => {
  return (
    <NotificationGroupWithStatus
      type='reaction'
      icon={StatusReactActiveIcon}
      iconId='react'
      accountIds={notification.sampleAccountIds}
      statusId={notification.statusId}
      timestamp={notification.latest_page_notification_at}
      count={notification.notifications_count}
      labelRenderer={reactionLabel}
      unread={unread}
    />
  );
};
