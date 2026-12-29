const {
    exactScheduleMinutes,
    exactScheduleDelays,
    switchRuleMode,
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
} = require('../../../src/modules/forwarding/exact');

describe('switchRuleMode', () => {
    test('should set the defaults of the exact mode and restore the keywords options when it is switched back', () => {
        const keywordsGroups = [{label: 'a', keywords: []}],
            rule = {label: 'rule', mode: 'keywords', antiFastEditDelay: 30, keywordsGroups};
        switchRuleMode(rule, 'exact');
        expect(rule).toMatchObject({mode: 'exact', exactTrigger: 'edit', exactMinInterval: 60, exactOnlyChanged: true});
        expect(exactScheduleDelays[rule.exactScheduleDelay]).toBe(0);
        expect(rule.keywordsGroups).toBe(keywordsGroups);
        expect(rule).not.toHaveProperty('antiFastEditDelay');
        rule.exactMessage = '4';
        rule.exactMinInterval = 0;
        switchRuleMode(rule, 'keywords');
        expect(rule).toMatchObject({mode: 'keywords', antiFastEditDelay: 30, keywordsGroups});
        expect(rule).not.toHaveProperty('exactMessage');
        switchRuleMode(rule, 'exact');
        expect(rule).toMatchObject({exactMessage: '4', exactMinInterval: 0});
    });

    test('should keep the options, if the same mode is selected again', () => {
        const rule = {mode: 'keywords', processMissedMaxCount: 5, keywordsGroups: [{label: 'a'}]};
        switchRuleMode(rule, 'keywords');
        expect(rule).toMatchObject({processMissedMaxCount: 5, keywordsGroups: [{label: 'a'}]});
    });
});

describe('parseMessageReference', () => {
    test.each([
        ['4', {messageId: 4, topicId: null, chatId: null, username: null}],
        [' https://t.me/Svitlobot_groups_kyiv/4 ', {messageId: 4, topicId: null, chatId: null, username: 'svitlobot_groups_kyiv'}],
        ['t.me/name/20/45?single', {messageId: 45, topicId: 20, chatId: null, username: 'name'}],
        ['https://t.me/c/123456/7', {messageId: 7, topicId: null, chatId: '123456', username: null}],
        ['https://t.me/c/123456/20/7', {messageId: 7, topicId: 20, chatId: '123456', username: null}],
    ])('should parse %s', (text, expected) => {
        expect(parseMessageReference(text)).toEqual(expected);
    });

    test.each([undefined, '', '0', '99999999999', 'text', 'https://t.me/name', 'https://t.me/c/123456', 'https://example.com/name/4'])(
        'should reject %s',
        (text) => {
            expect(parseMessageReference(text)).toBeNull();
        },
    );
});

describe('isReferenceOfChat', () => {
    const entity = {id: 100n, username: 'Main', usernames: [{username: 'Extra'}]};

    test('should compare the chat id or any username of the chat', () => {
        expect(isReferenceOfChat(parseMessageReference('t.me/c/100/4'), entity)).toBe(true);
        expect(isReferenceOfChat(parseMessageReference('t.me/c/101/4'), entity)).toBe(false);
        expect(isReferenceOfChat(parseMessageReference('t.me/main/4'), entity)).toBe(true);
        expect(isReferenceOfChat(parseMessageReference('t.me/extra/4'), entity)).toBe(true);
        expect(isReferenceOfChat(parseMessageReference('t.me/other/4'), entity)).toBe(false);
        expect(isReferenceOfChat(parseMessageReference('t.me/other/4'), {id: 1n, usernames: null})).toBe(false);
    });

    test('should accept the id without a chat', () => {
        expect(isReferenceOfChat(parseMessageReference('4'), entity)).toBe(true);
    });
});

describe('getSourceByReference', () => {
    const dialogs = [
            {isUser: true, entity: {id: 100n, username: 'person'}},
            {isChannel: true, isGroup: false, entity: {id: 100n, username: 'News'}},
            {isChannel: true, isGroup: true, entity: {id: 200n, username: 'chat'}},
            {isChannel: true, isGroup: true, entity: {id: 300n, forum: true}},
        ],
        source = (link) => getSourceByReference(parseMessageReference(link), dialogs);

    test('should find the channel or group', () => {
        expect(source('https://t.me/news/4')).toEqual({type: 'channel', id: '100'});
        expect(source('https://t.me/c/100/4')).toEqual({type: 'channel', id: '100'});
        expect(source('https://t.me/chat/4')).toEqual({type: 'group', id: '200'});
    });

    test('should set the topic of the forum, if it is in the link', () => {
        expect(source('https://t.me/c/300/20/45')).toEqual({type: 'topic', id: '300', topicId: 20});
        expect(source('https://t.me/c/300/45')).toEqual({type: 'group', id: '300'});
        expect(source('https://t.me/chat/20/45')).toEqual({type: 'group', id: '200'});
    });

    test('should return null for an unknown chat, a user or just an id', () => {
        expect(source('https://t.me/other/4')).toBeNull();
        expect(source('https://t.me/person/4')).toBeNull();
        expect(source('4')).toBeNull();
    });
});

describe('triggers', () => {
    test('should depend on the mode and the trigger', () => {
        expect(isTriggeredByEdit({mode: 'exact', exactTrigger: 'edit'})).toBe(true);
        expect(isTriggeredByEdit({mode: 'exact', exactTrigger: 'schedule'})).toBe(false);
        expect(isTriggeredBySchedule({mode: 'exact', exactTrigger: 'edit'})).toBe(false);
        expect(isTriggeredBySchedule({mode: 'exact', exactTrigger: 'both'})).toBe(true);
        expect(isTriggeredByEdit({mode: 'keywords', exactTrigger: 'both'})).toBe(false);
    });
});

describe('isScheduleDue', () => {
    const at = (hours, minutes) => new Date(2026, 0, 15, hours, minutes, 0);

    test('should be aligned to the full minutes and hours', () => {
        expect(isScheduleDue(1, at(13, 7))).toBe(true);
        expect(isScheduleDue(15, at(13, 45))).toBe(true);
        expect(isScheduleDue(15, at(13, 46))).toBe(false);
        expect(isScheduleDue(60, at(13, 0))).toBe(true);
        expect(isScheduleDue(180, at(13, 0))).toBe(false);
        expect(isScheduleDue(180, at(15, 0))).toBe(true);
        expect(isScheduleDue(1440, at(0, 0))).toBe(true);
        expect(isScheduleDue(undefined, at(0, 0))).toBe(false);
    });

    test('should have only the intervals which divide a day', () => {
        expect(exactScheduleMinutes.every((minutes) => 1440 % minutes === 0)).toBe(true);
    });
});

describe('isContentChanged', () => {
    const photo = (id) => ({photo: {id}}),
        first = getMessageContent([{message: '17:20', media: photo(1n)}]);

    test('should combine the text and media of all parts', () => {
        expect(getMessageContent([{message: 'a', media: photo(1n)}, {message: '', media: {document: {id: 2n}}}, {message: 'b'}])).toEqual({
            text: 'a\nb',
            media: '1,2',
        });
    });

    test('should be changed, if it was not forwarded yet or the text differs', () => {
        expect(isContentChanged(undefined, first, false)).toBe(true);
        expect(isContentChanged(first, first, true)).toBe(false);
        expect(isContentChanged(first, getMessageContent([{message: '17:30', media: photo(1n)}]), false)).toBe(true);
    });

    test('should compare the image only on request or without a text', () => {
        const uploadedAgain = getMessageContent([{message: '17:20', media: photo(2n)}]);
        expect(isContentChanged(first, uploadedAgain, false)).toBe(false);
        expect(isContentChanged(first, uploadedAgain, true)).toBe(true);
        expect(isContentChanged({text: '', media: '1'}, {text: '', media: '2'}, false)).toBe(true);
    });
});

describe('getEditDelay', () => {
    const minute = 60 * 1000;

    test('should wait for the rest of the minimum interval', () => {
        expect(getEditDelay(undefined, 60, 1000 * minute)).toBe(0);
        expect(getEditDelay({time: 1000 * minute}, 60, 1010 * minute)).toBe(50 * minute);
        expect(getEditDelay({time: 1000 * minute}, 60, 1060 * minute)).toBe(0);
        expect(getEditDelay({time: 1000 * minute}, 0, 1000 * minute)).toBe(0);
    });

    test('should not wait longer than the interval, if the clock is moved back', () => {
        expect(getEditDelay({time: 1000 * minute}, 60, 10 * minute)).toBe(60 * minute);
    });
});

describe('getForwardedIds', () => {
    test('should return the ids of the own request only', () => {
        const updates = [
            {className: 'UpdateMessageID', randomId: 11n, id: 501},
            {className: 'UpdateMessageID', randomId: 99n, id: 502},
            {className: 'UpdateNewChannelMessage'},
        ];
        expect(getForwardedIds({updates}, [11n])).toEqual([501]);
        expect(getForwardedIds(undefined, [11n])).toEqual([]);
    });
});
