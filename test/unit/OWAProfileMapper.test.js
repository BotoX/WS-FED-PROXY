const OWAProfileMapper = require('../../util/OWAProfileMapper');

const CLAIM_UPN = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/upn';
const CLAIM_SID = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/primarysid';
const CLAIM_NAME_ID = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier';
const CLAIM_IMMUTABLE_ID = 'http://schemas.microsoft.com/LiveID/Federation/2008/05/ImmutableID';
const CLAIM_AUTH_METHOD = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/authenticationmethod';
const CLAIM_EMAIL = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress';
const CLAIM_NAME = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name';
const CLAIM_GIVENNAME = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/givenname';
const CLAIM_SURNAME = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/surname';

describe('OWAProfileMapper', () => {
    const user = {
        id: 'user@corp.example',
        upn: 'user@corp.example',
        sid: 'S-1-5-21-1234',
        name: 'user@corp.example',
        givenname: 'Alice',
        surname: 'Example',
        email: 'alice@corp.example',
    };

    test('getClaims maps nameIdentifier', () => {
        const mapper = new OWAProfileMapper(user);
        expect(mapper.getClaims()[CLAIM_NAME_ID]).toBe(user.id);
    });

    test('getClaims maps UPN to the correct WS-Fed claim URI', () => {
        const mapper = new OWAProfileMapper(user);
        expect(mapper.getClaims()[CLAIM_UPN]).toBe(user.upn);
    });

    test('getClaims maps SID to the correct WS-Fed claim URI', () => {
        const mapper = new OWAProfileMapper(user);
        expect(mapper.getClaims()[CLAIM_SID]).toBe(user.sid);
    });

    test('getClaims maps Microsoft 365 ImmutableID, authenticationmethod, and profile claims', () => {
        const claims = new OWAProfileMapper(user).getClaims();
        expect(claims[CLAIM_IMMUTABLE_ID]).toBe(user.id);
        expect(claims[CLAIM_AUTH_METHOD]).toBe('http://schemas.microsoft.com/claims/multipleauthn');
        expect(claims[CLAIM_NAME]).toBe(user.name);
        expect(claims[CLAIM_GIVENNAME]).toBe(user.givenname);
        expect(claims[CLAIM_SURNAME]).toBe(user.surname);
        expect(claims[CLAIM_EMAIL]).toBe(user.email);
    });

    test('getClaims omits undefined optional profile claims', () => {
        const claims = new OWAProfileMapper({ id: 'u', upn: 'u@corp', sid: 'S-1-5-21-1' }).getClaims();
        expect(CLAIM_NAME in claims).toBe(false);
        expect(CLAIM_GIVENNAME in claims).toBe(false);
        expect(CLAIM_SURNAME in claims).toBe(false);
        expect(CLAIM_EMAIL in claims).toBe(false);
    });

    test('getNameIdentifier returns nameIdentifier matching user id', () => {
        const mapper = new OWAProfileMapper(user);
        expect(mapper.getNameIdentifier().nameIdentifier).toBe(user.id);
    });

    test('metadata declares required UPN, SID, and ImmutableID claim types', () => {
        const ids = OWAProfileMapper.prototype.metadata.map(m => m.id);
        expect(ids).toContain(CLAIM_UPN);
        expect(ids).toContain(CLAIM_SID);
        expect(ids).toContain(CLAIM_IMMUTABLE_ID);
    });

    test('can be called without new', () => {
        const mapper = OWAProfileMapper(user);
        expect(mapper.getClaims()[CLAIM_UPN]).toBe(user.upn);
    });
});
