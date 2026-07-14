import { Request } from 'express';
import { ParamsDictionary } from 'express-serve-static-core';
import { IntrospectionResponse, Issuer } from 'openid-client';
import { AuthenticateCallback, Strategy } from 'passport';
import { ParsedQs } from 'qs';
type ZitadelJwtProfile = {
    type: 'application';
    keyId: string;
    key: string;
    appId: string;
    clientId: string;
};
type EndpointAuthorization = {
    type: 'basic';
    clientId: string;
    clientSecret: string;
} | {
    type: 'jwt-profile';
    profile: ZitadelJwtProfile;
};
export type VerifyFunction = (payload: IntrospectionResponse, verified: AuthenticateCallback) => void;
export type ZitadelIntrospectionOptions = {
    authority: string;
    authorization: EndpointAuthorization;
    discoveryEndpoint?: string;
    introspectionEndpoint?: string;
    issuer?: Issuer;
    headers?: Record<string, string>;
};
export declare class ZitadelIntrospectionStrategy extends Strategy {
    private readonly options;
    private readonly verify?;
    name: string;
    private issuer;
    private introspectionEndpoint;
    private introspect?;
    constructor(options: ZitadelIntrospectionOptions, verify?: VerifyFunction | undefined);
    static create(options: ZitadelIntrospectionOptions, verify?: VerifyFunction): Promise<ZitadelIntrospectionStrategy>;
    private get clientId();
    authenticate(req: Request<ParamsDictionary, unknown, unknown, ParsedQs, Record<string, any>>): Promise<void>;
    private getIntrospecter;
}
export {};
