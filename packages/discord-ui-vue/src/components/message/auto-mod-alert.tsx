import type { AutoModAlertView, UserInteractionHandlers } from "@arcscord/discord-ui-core";
// Vue rendering adapted from the React adapter; see THIRD_PARTY_NOTICES.
import { splitAutoModMatch } from "@arcscord/discord-ui-core";
import { defineRenderer } from "../../rendering";
import { Author } from "../author/author";
import { Avatar } from "../author/avatar";
import { Markdown } from "../content/markdown";
import { MessageFrame } from "./message-frame";
import { MessageTimestamp } from "./message-timestamp";

type AutoModAlertPropsInput = UserInteractionHandlers<MouseEvent> & {
  alert: AutoModAlertView;
  onActionClick?: ((alertId: string, actionId: string) => void) | undefined;
};
export type AutoModAlertProps = AutoModAlertPropsInput;
export type AutoModAlertSlots = Record<string, never>;
export const AutoModAlert = defineRenderer<AutoModAlertProps, AutoModAlertPropsInput, AutoModAlertSlots>("AutoModAlert", [
  "alert",
  "onActionClick",
  "onUserClick",
  "onUserContextMenu",
], [], (input) => {
  return () => {
    const { alert, onActionClick, onUserClick, onUserContextMenu } = input(true);
    return (
      <MessageFrame>
        {{
          avatar: () => <Avatar tabIndex={-1} onUserClick={onUserClick} onUserContextMenu={onUserContextMenu} author={alert.author} />,
          header: () => (
            <header class="dui-message-header dui-automod-header">
              <Author onUserClick={onUserClick} onUserContextMenu={onUserContextMenu} author={alert.author} />
              {alert.badge
                ? <span class="dui-bot-badge">{`✓ ${alert.badge}`}</span>
                : null}
              <span class="dui-automod-summary"><Markdown inline content={alert.summary} referenceTime={alert.timestamp} /></span>
              <MessageTimestamp timestamp={alert.timestamp} />
            </header>
          ),
          default: () => (
            <div class="dui-automod-card">
              <div class="dui-automod-flagged">
                <Avatar onUserClick={onUserClick} onUserContextMenu={onUserContextMenu} author={alert.member} />
                <div class="dui-automod-message">
                  <Author onUserClick={onUserClick} onUserContextMenu={onUserContextMenu} author={alert.member} />
                  <div class="dui-automod-text">
                    {splitAutoModMatch(alert.content, alert.matched).map((part, index) => part.matched
                      ? <mark key={index} class="dui-automod-match">{part.text}</mark>
                      : part.text)}
                  </div>
                  {alert.details?.length
                    ? <ul class="dui-automod-details">{alert.details.map((detail, index) => <li key={index}>{detail}</li>)}</ul>
                    : null}
                </div>
              </div>
              {alert.actions?.length
                ? (
                    <div class="dui-automod-actions">
                      {alert.actions.map(action => <button key={action.id} type="button" class="dui-automod-action" onClick={() => onActionClick?.(alert.id, action.id)}>{action.label}</button>)}
                    </div>
                  )
                : null}
            </div>
          ),
        }}
      </MessageFrame>
    );
  };
});
export type AutoModAlertEmits = import("../../public-component").EventsFromProps<UserInteractionHandlers<MouseEvent>>;
