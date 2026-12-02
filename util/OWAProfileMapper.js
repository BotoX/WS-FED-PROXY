/*
Copyright (C) ws-fed proxy  Armin Felder

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

const fm = {
    'nameIdentifier': 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier',
    'email': 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress',
    'name': 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name',
    'givenname': 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/givenname',
    'surname': 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/surname',
    'upn': 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/upn',
    'sid': 'http://schemas.microsoft.com/ws/2008/06/identity/claims/primarysid',
    'ImmutableID': 'http://schemas.microsoft.com/LiveID/Federation/2008/05/ImmutableID',
    'authenticationmethod': 'http://schemas.microsoft.com/ws/2008/06/identity/claims/authenticationmethod',
};

/**
 *
 * Passport User Profile Mapper
 *
 * A class to map passport.js user profile to a wsfed claims based identity.
 *
 * Passport Profile:
 * http://passportjs.org/guide/profile/
 *
 * Claim Types:
 * http://msdn.microsoft.com/en-us/library/microsoft.identitymodel.claims.claimtypes_members.aspx
 *
 * @param  {Object} pu Passport.js user profile
 */
function OWAProfileMapper (pu) {
    if (!(this instanceof OWAProfileMapper)) {
        return new OWAProfileMapper(pu);
    }
    this._pu = pu;
}

/**
 * map passport.js user profile to a wsfed claims based identity.
 *
 * @return {Object}    WsFederation claim identity
 */
OWAProfileMapper.prototype.getClaims = function () {
    const claims = {};

    claims[fm.nameIdentifier] = this._pu.id;
    claims[fm.upn] = this._pu.upn;
    claims[fm.sid] = this._pu.sid;
    if (this._pu.name !== undefined) claims[fm.name] = this._pu.name;
    if (this._pu.givenname !== undefined) claims[fm.givenname] = this._pu.givenname;
    if (this._pu.surname !== undefined) claims[fm.surname] = this._pu.surname;
    if (this._pu.email !== undefined) claims[fm.email] = this._pu.email;
    claims[fm.ImmutableID] = this._pu.id;
    claims[fm.authenticationmethod] = 'http://schemas.microsoft.com/claims/multipleauthn';

    return claims;
};

/**
 * returns the nameidentifier for the saml token.
 *
 * @return {Object} object containing a nameIdentifier property and optional nameIdentifierFormat.
 */
OWAProfileMapper.prototype.getNameIdentifier = function () {
    const claims = this.getClaims();

    return {
        nameIdentifier: claims[fm.nameIdentifier],
    };

};

/**
 * claims metadata used in the metadata endpoint.
 *
 * @param  {Object} pu Passport.js profile
 * @return {[type]}    WsFederation claim identity
 */
OWAProfileMapper.prototype.metadata = [{
    id: 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress',
    optional: true,
    displayName: 'E-Mail Address',
    description: 'The e-mail address of the user',
}, {
    id: 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/givenname',
    optional: true,
    displayName: 'Given Name',
    description: 'The given name of the user',
}, {
    id: 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name',
    optional: true,
    displayName: 'Name',
    description: 'The unique name of the user',
}, {
    id: 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/surname',
    optional: true,
    displayName: 'Surname',
    description: 'The surname of the user',
}, {
    id: 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier',
    optional: true,
    displayName: 'Name ID',
    description: 'The SAML name identifier of the user',
}, {
    id: 'http://schemas.microsoft.com/ws/2008/06/identity/claims/primarysid',
    optional: false,
    displayName: 'Primary SID',
    description: 'The objectSid of the user in base64',
}, {
    id: 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/upn',
    optional: false,
    displayName: 'User Principal Name',
    description: 'The UPN (User Principal Name) of the user',
}, {
    id: 'http://schemas.microsoft.com/LiveID/Federation/2008/05/ImmutableID',
    optional: false,
    displayName: 'ImmutableID',
    description: 'The objectGUID of the user in Microsoft base64',
}];

module.exports = OWAProfileMapper;
