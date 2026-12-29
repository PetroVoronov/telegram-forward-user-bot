/** Logic of the "Exact message" rules, i.e. the rules which follow one periodically edited message **/

const ruleModeKeywords = 'keywords';
const ruleModeExact = 'exact';

const exactTriggerEdit = 'edit';
const exactTriggerSchedule = 'schedule';
const exactTriggerBoth = 'both';

// All values divide a day without a remainder, so the schedule is the same every day
const exactScheduleMinutes = [1, 5, 10, 15, 30, 60, 120, 180, 360, 720, 1440];

// Delays of the forward on schedule, in seconds
const exactScheduleDelays = {'0s': 0, '15s': 15, '30s': 30, '1m': 60, '2m': 120, '3m': 180, '4m': 240, '5m': 300, '10m': 600, '15m': 900};

// Options used only in one of the modes, with their defaults. The options of the other mode are not shown in the menu
const modeOptions = {
  [ruleModeKeywords]: {
    processReplyOnForwarded: false,
    processEditsOnForwarded: false,
    antiFastEditDelay: 0,
    processMissedMaxCount: 0,
  },
  [ruleModeExact]: {
    exactMessage: undefined,
    exactTrigger: exactTriggerEdit,
    exactMinInterval: 60,
    exactSchedule: 60,
    exactScheduleDelay: '0s',
    exactOnlyChanged: true,
    exactCompareImage: false,
    exactReplacePrevious: false,
  },
};

/**
 * Check if the rule follows one message. The rules of the earlier versions have no mode, they work by keywords.
 * @param {object} rule - The forwarding rule
 * @returns {boolean} True for the "Exact message" rule
 **/
function isExactRule(rule) {
  return rule?.mode === ruleModeExact;
}

/**
 * Prepare the options of the rule for the mode. The options of the other mode are put aside in `hiddenOptions`, as the menu shows
 * any option with a value, and are restored when the mode is switched back.
 * @param {object} rule - The forwarding rule, changed in place
 * @param {string} mode - The new mode
 **/
function switchRuleMode(rule, mode) {
  const hidden = {...rule.hiddenOptions};
  for (const [optionsMode, optionsOfMode] of Object.entries(modeOptions)) {
    for (const [key, defaultValue] of Object.entries(optionsOfMode)) {
      if (optionsMode !== mode) {
        if (rule[key] !== undefined) {
          hidden[key] = rule[key];
        }
        delete rule[key];
      } else {
        const value = rule[key] ?? hidden[key] ?? structuredClone(defaultValue);
        if (value !== undefined) {
          rule[key] = value;
        }
        delete hidden[key];
      }
    }
  }
  rule.mode = mode;
  rule.hiddenOptions = hidden;
}

/**
 * Set the missing options of the "Exact message" rule, i.e. added in the later versions, to the defaults
 * @param {object} rule - The forwarding rule, changed in place
 * @returns {boolean} True if the rule is changed
 **/
function applyExactDefaults(rule) {
  let changed = false;
  for (const [key, value] of Object.entries(modeOptions[ruleModeExact])) {
    if (isExactRule(rule) && rule[key] === undefined && value !== undefined) {
      rule[key] = value;
      changed = true;
    }
  }
  return changed;
}

/**
 * Parse the reference to the message: a link of a public chat (https://t.me/name/4), of a private one (https://t.me/c/123/4),
 * both optionally with a topic id before the message id, or just a message id
 * @param {string} text - The link or the id
 * @returns {{messageId: number, topicId: number|null, chatId: string|null, username: string|null}|null} The parsed reference, null if it is wrong
 **/
function parseMessageReference(text) {
  const value = `${text ?? ''}`.trim();
  let messageId = 0,
    topicId = null,
    chatId = null,
    username = null;
  if (/^\d+$/.test(value)) {
    messageId = Number(value);
  } else {
    const path = /^(?:https?:\/\/)?(?:www\.)?(?:t|telegram)\.me\/([^?#]+)/i.exec(value)?.[1],
      parts = (path ?? '').split('/').filter((part) => part !== ''),
      isPrivate = parts[0] === 'c',
      chat = isPrivate ? parts[1] : parts[0],
      ids = parts.slice(isPrivate ? 2 : 1);
    if (ids.length < 1 || ids.length > 2 || ids.some((id) => /^\d+$/.test(id) === false)) {
      return null;
    }
    if ((isPrivate ? /^\d+$/ : /^[a-z]\w+$/i).test(chat) === false) {
      return null;
    }
    messageId = Number(ids.at(-1));
    topicId = ids.length === 2 ? Number(ids[0]) : null;
    chatId = isPrivate ? chat : null;
    username = isPrivate ? null : chat.toLowerCase();
  }
  // The message id is a positive 32-bit integer
  return messageId > 0 && messageId <= 0x7fffffff ? {messageId, topicId, chatId, username} : null;
}

/**
 * Check if the message reference points to the chat. The reference without a chat, i.e. just an id, fits any chat.
 * @param {object} reference - The parsed reference, see parseMessageReference()
 * @param {object} entity - The chat entity
 * @returns {boolean} True if the reference belongs to the chat
 **/
function isReferenceOfChat(reference, entity) {
  if (reference.chatId !== null) {
    return `${entity?.id}` === reference.chatId;
  }
  if (reference.username !== null) {
    return [entity?.username, ...(entity?.usernames ?? []).map((item) => item?.username)].some(
      (name) => typeof name === 'string' && name.toLowerCase() === reference.username,
    );
  }
  return true;
}

/**
 * Get the source of the rule by the message link
 * @param {object} reference - The parsed reference, see parseMessageReference()
 * @param {object[]} dialogs - The available dialogs
 * @returns {{type: string, id: string, topicId?: number}|null} The source, null if the link has no chat or the chat is not available
 **/
function getSourceByReference(reference, dialogs) {
  if (reference.chatId === null && reference.username === null) {
    return null;
  }
  // Only groups and channels have links to the messages
  const dialog = dialogs.find((item) => (item.isGroup || item.isChannel) && isReferenceOfChat(reference, item.entity));
  if (dialog === undefined) {
    return null;
  }
  const id = `${dialog.entity.id}`;
  if (dialog.entity.forum === true && reference.topicId !== null) {
    return {type: 'topic', id, topicId: reference.topicId};
  }
  return {type: dialog.isGroup ? 'group' : 'channel', id};
}

function isTriggeredByEdit(rule) {
  return isExactRule(rule) && [exactTriggerEdit, exactTriggerBoth].includes(rule.exactTrigger);
}

function isTriggeredBySchedule(rule) {
  return isExactRule(rule) && [exactTriggerSchedule, exactTriggerBoth].includes(rule.exactTrigger);
}

/**
 * Check if the scheduled rule has to run in this minute. The schedule is counted from the local midnight.
 * @param {number} scheduleMinutes - The schedule interval in minutes
 * @param {Date} date - The current time
 * @returns {boolean} True if the rule has to run
 **/
function isScheduleDue(scheduleMinutes, date) {
  return scheduleMinutes > 0 && (date.getHours() * 60 + date.getMinutes()) % scheduleMinutes === 0;
}

/**
 * Get the content of the message (or of all parts of the album) to detect the changes
 * @param {object[]} messages - The message, or the parts of the album
 * @returns {{text: string, media: string}} The text and the ids of the media
 **/
function getMessageContent(messages) {
  return {
    text: messages
      .map((message) => message.message)
      .filter((text) => typeof text === 'string' && text !== '')
      .join('\n'),
    media: messages
      .map((message) => message.media?.photo?.id ?? message.media?.document?.id)
      .filter((id) => id !== undefined && id !== null)
      .map(String)
      .join(','),
  };
}

/**
 * Check if the content differs from the last forwarded one. The same image can get a new id when it is uploaded again,
 * so the media is compared only on request, or if there is no text to compare.
 * @param {object|undefined} state - The state of the last forward
 * @param {{text: string, media: string}} content - The current content
 * @param {boolean} compareImage - Compare the media too
 * @returns {boolean} True if the content is changed or was not forwarded yet
 **/
function isContentChanged(state, content, compareImage) {
  if (state === undefined || state === null || state.text !== content.text) {
    return true;
  }
  return (compareImage === true || content.text === '') && state.media !== content.media;
}

/**
 * Get the time to wait before the next forward caused by an edit
 * @param {object|undefined} state - The state of the last forward
 * @param {number} minInterval - The minimum interval in minutes
 * @param {number} now - The current time in milliseconds
 * @returns {number} The delay in milliseconds, 0 to forward now
 **/
function getEditDelay(state, minInterval, now) {
  const interval = (minInterval || 0) * 60 * 1000;
  // Limited by the interval, as the system clock can be moved back
  return Math.min(Math.max((state?.time || 0) + interval - now, 0), interval);
}

/**
 * Get the ids of the new messages from the result of the forward request
 * @param {object} result - The request result
 * @param {Array} randomIds - The random ids of the request
 * @returns {number[]} The ids of the messages in the destination
 **/
function getForwardedIds(result, randomIds) {
  const expected = new Set(randomIds.map(String));
  return (result?.updates ?? [])
    .filter((update) => update.className === 'UpdateMessageID' && expected.has(`${update.randomId}`))
    .map((update) => update.id);
}

module.exports = {
  ruleModeKeywords,
  ruleModeExact,
  exactTriggerEdit,
  exactTriggerSchedule,
  exactTriggerBoth,
  exactScheduleMinutes,
  exactScheduleDelays,
  isExactRule,
  switchRuleMode,
  applyExactDefaults,
  parseMessageReference,
  isReferenceOfChat,
  getSourceByReference,
  isTriggeredByEdit,
  isTriggeredBySchedule,
  isScheduleDue,
  getMessageContent,
  isContentChanged,
  getEditDelay,
  getForwardedIds,
};
