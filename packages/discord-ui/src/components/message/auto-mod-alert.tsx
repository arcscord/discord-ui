import type { AutoModAlertView } from "@arcscord/discord-ui-core";
import type { UserInteractionHandlers } from "../../interactions";
import { splitAutoModMatch } from "@arcscord/discord-ui-core";
import { Author } from "../author/author";
import { Avatar } from "../author/avatar";
import { Markdown } from "../content/markdown";
import { MessageFrame } from "./message-frame";
import { MessageTimestamp } from "./message-timestamp";

export type AutoModAlertProps = UserInteractionHandlers & {
  alert: AutoModAlertView;
  onActionClick?: ((alertId: string, actionId: string) => void) | undefined;
};

export function AutoModAlert({ alert, onActionClick, ...handlers }: AutoModAlertProps) {
  return (
    <MessageFrame
      avatar={<Avatar tabIndex={-1} author={alert.author} {...handlers} />}
      header={(
        <header className="dui-message-header dui-automod-header">
          <Author author={alert.author} {...handlers} />
          {alert.badge
            ? <span className="dui-bot-badge">{`✓ ${alert.badge}`}</span>
            : null}
          <span className="dui-automod-summary"><Markdown inline content={alert.summary} referenceTime={alert.timestamp} /></span>
          <MessageTimestamp timestamp={alert.timestamp} />
        </header>
      )}
    >
      <div className="dui-automod-card">
        <div className="dui-automod-flagged">
          <Avatar author={alert.member} {...handlers} />
          <div className="dui-automod-message">
            <Author author={alert.member} {...handlers} />
            <div className="dui-automod-text">
              {splitAutoModMatch(alert.content, alert.matched).map((part, index) => part.matched
                ? <mark key={index} className="dui-automod-match">{part.text}</mark>
                : part.text)}
            </div>
            {alert.details?.length
              ? <ul className="dui-automod-details">{alert.details.map((detail, index) => <li key={index}>{detail}</li>)}</ul>
              : null}
          </div>
        </div>
        {alert.actions?.length
          ? (
              <div className="dui-automod-actions">
                {alert.actions.map(action => <button key={action.id} type="button" className="dui-automod-action" onClick={() => onActionClick?.(alert.id, action.id)}>{action.label}</button>)}
              </div>
            )
          : null}
      </div>
    </MessageFrame>
  );
}
