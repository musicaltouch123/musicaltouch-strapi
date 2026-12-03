import type { Schema, Struct } from '@strapi/strapi';

export interface AdminApiToken extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_api_tokens';
  info: {
    description: '';
    displayName: 'Api Token';
    name: 'Api Token';
    pluralName: 'api-tokens';
    singularName: 'api-token';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    adminPermissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::permission'
    >;
    adminUserOwner: Schema.Attribute.Relation<'manyToOne', 'admin::user'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<''>;
    encryptedKey: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    expiresAt: Schema.Attribute.DateTime;
    kind: Schema.Attribute.Enumeration<['content-api', 'admin']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'content-api'>;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::api-token'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::api-token-permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.Enumeration<['read-only', 'full-access', 'custom']> &
      Schema.Attribute.DefaultTo<'read-only'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminApiTokenPermission extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_api_token_permissions';
  info: {
    description: '';
    displayName: 'API Token Permission';
    name: 'API Token Permission';
    pluralName: 'api-token-permissions';
    singularName: 'api-token-permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::api-token-permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<'manyToOne', 'admin::api-token'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminPermission extends Struct.CollectionTypeSchema {
  collectionName: 'admin_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'Permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    actionParameters: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    apiToken: Schema.Attribute.Relation<'manyToOne', 'admin::api-token'>;
    conditions: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<[]>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::permission'> &
      Schema.Attribute.Private;
    properties: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<'manyToOne', 'admin::role'>;
    subject: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminRole extends Struct.CollectionTypeSchema {
  collectionName: 'admin_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'Role';
    pluralName: 'roles';
    singularName: 'role';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::role'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<'oneToMany', 'admin::permission'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<'manyToMany', 'admin::user'>;
  };
}

export interface AdminSession extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_sessions';
  info: {
    description: 'Session Manager storage';
    displayName: 'Session';
    name: 'Session';
    pluralName: 'sessions';
    singularName: 'session';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    absoluteExpiresAt: Schema.Attribute.DateTime & Schema.Attribute.Private;
    childId: Schema.Attribute.String & Schema.Attribute.Private;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    deviceId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    expiresAt: Schema.Attribute.DateTime &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::session'> &
      Schema.Attribute.Private;
    metadata: Schema.Attribute.JSON & Schema.Attribute.Private;
    origin: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    sessionId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique;
    status: Schema.Attribute.String & Schema.Attribute.Private;
    type: Schema.Attribute.String & Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    userId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferToken extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_transfer_tokens';
  info: {
    description: '';
    displayName: 'Transfer Token';
    name: 'Transfer Token';
    pluralName: 'transfer-tokens';
    singularName: 'transfer-token';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<''>;
    expiresAt: Schema.Attribute.DateTime;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token-permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferTokenPermission
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_transfer_token_permissions';
  info: {
    description: '';
    displayName: 'Transfer Token Permission';
    name: 'Transfer Token Permission';
    pluralName: 'transfer-token-permissions';
    singularName: 'transfer-token-permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token-permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<'manyToOne', 'admin::transfer-token'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminUser extends Struct.CollectionTypeSchema {
  collectionName: 'admin_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'User';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    apiTokens: Schema.Attribute.Relation<'oneToMany', 'admin::api-token'> &
      Schema.Attribute.Private;
    blocked: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    firstname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    isActive: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    lastname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::user'> &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    preferedLanguage: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    registrationToken: Schema.Attribute.String & Schema.Attribute.Private;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    resetPasswordTokenExpiresAt: Schema.Attribute.DateTime &
      Schema.Attribute.Private;
    roles: Schema.Attribute.Relation<'manyToMany', 'admin::role'> &
      Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String;
  };
}

export interface ApiAboutAbout extends Struct.SingleTypeSchema {
  collectionName: 'abouts';
  info: {
    description: 'Write about yourself and the content you create';
    displayName: 'About';
    pluralName: 'abouts';
    singularName: 'about';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    hero: Schema.Attribute.Component<
      'shared.about-and-csr-first-component',
      false
    >;
    in_the_media: Schema.Attribute.Component<
      'shared.about-and-csr-partners',
      false
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::about.about'> &
      Schema.Attribute.Private;
    meet_our_founder: Schema.Attribute.Component<
      'shared.about-and-csr-second-component',
      false
    >;
    our_story: Schema.Attribute.Component<'shared.about-our-story', false>;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiArticleArticle extends Struct.CollectionTypeSchema {
  collectionName: 'articles';
  info: {
    description: 'Create your blog content';
    displayName: 'Article';
    pluralName: 'articles';
    singularName: 'article';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    author: Schema.Attribute.Relation<'manyToOne', 'api::author.author'>;
    blocks: Schema.Attribute.DynamicZone<
      ['shared.media', 'shared.quote', 'shared.rich-text', 'shared.slider']
    >;
    categories: Schema.Attribute.Relation<
      'manyToMany',
      'api::category.category'
    >;
    cover: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    display_date: Schema.Attribute.Date;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::article.article'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    slug: Schema.Attribute.UID<'title'>;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiAuthorAuthor extends Struct.CollectionTypeSchema {
  collectionName: 'authors';
  info: {
    description: 'Create authors for your content';
    displayName: 'Author';
    pluralName: 'authors';
    singularName: 'author';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    avatar: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::author.author'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiBandCategoryBandCategory
  extends Struct.CollectionTypeSchema {
  collectionName: 'band_categories';
  info: {
    displayName: 'Band Category';
    pluralName: 'band-categories';
    singularName: 'band-category';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    band_types: Schema.Attribute.Relation<
      'oneToMany',
      'api::band-type.band-type'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::band-category.band-category'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    youtube_videos: Schema.Attribute.Relation<
      'oneToMany',
      'api::youtube-video.youtube-video'
    >;
  };
}

export interface ApiBandTypeBandType extends Struct.CollectionTypeSchema {
  collectionName: 'band_types';
  info: {
    displayName: 'Band Type';
    pluralName: 'band-types';
    singularName: 'band-type';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    ambiance: Schema.Attribute.String;
    atmosphare: Schema.Attribute.String;
    badge: Schema.Attribute.String;
    band_category: Schema.Attribute.Relation<
      'manyToOne',
      'api::band-category.band-category'
    >;
    best_for: Schema.Attribute.String;
    cover_if_any: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::band-type.band-type'
    > &
      Schema.Attribute.Private;
    page_link_if_any: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    signature_video_link: Schema.Attribute.String;
    sound: Schema.Attribute.String;
    title: Schema.Attribute.String;
    typical_line_up: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    youtube_videos: Schema.Attribute.Relation<
      'manyToMany',
      'api::youtube-video.youtube-video'
    >;
  };
}

export interface ApiCategoryCategory extends Struct.CollectionTypeSchema {
  collectionName: 'categories';
  info: {
    description: 'Organize your content into categories';
    displayName: 'Category';
    pluralName: 'categories';
    singularName: 'category';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    articles: Schema.Attribute.Relation<'manyToMany', 'api::article.article'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::category.category'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    slug: Schema.Attribute.UID;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCircusActCircusAct extends Struct.CollectionTypeSchema {
  collectionName: 'circus_acts';
  info: {
    displayName: 'Circus Act';
    pluralName: 'circus-acts';
    singularName: 'circus-act';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    blurb: Schema.Attribute.Text;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    format: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    intro: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::circus-act.circus-act'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    slug: Schema.Attribute.UID<'name'> & Schema.Attribute.Required;
    specs: Schema.Attribute.Component<'shared.circus-spec', true>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    video: Schema.Attribute.Relation<
      'oneToOne',
      'api::youtube-video.youtube-video'
    >;
  };
}

export interface ApiCircusActsPageCircusActsPage
  extends Struct.SingleTypeSchema {
  collectionName: 'circus_acts_pages';
  info: {
    displayName: 'Circus Acts Page';
    pluralName: 'circus-acts-pages';
    singularName: 'circus-acts-page';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    also_consider_title: Schema.Attribute.String;
    back_link: Schema.Attribute.String;
    back_link_text: Schema.Attribute.String;
    band: Schema.Attribute.Component<'shared.circus-band', false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    hero: Schema.Attribute.Component<'shared.common-hero-without-image', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::circus-acts-page.circus-acts-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiConcertsPageConcertsPage extends Struct.SingleTypeSchema {
  collectionName: 'concerts_pages';
  info: {
    displayName: 'Concerts Page';
    pluralName: 'concerts-pages';
    singularName: 'concerts-page';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    features: Schema.Attribute.Component<'shared.concert-feature', true>;
    hero: Schema.Attribute.Component<
      'shared.about-and-csr-first-component',
      false
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::concerts-page.concerts-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCorporateEmceeCorporateEmcee
  extends Struct.SingleTypeSchema {
  collectionName: 'corporate_emcees';
  info: {
    displayName: 'Corporate Emcee';
    pluralName: 'corporate-emcees';
    singularName: 'corporate-emcee';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    faq: Schema.Attribute.Component<'shared.faq-section', false>;
    feature_image: Schema.Attribute.Component<'shared.feature-image', false>;
    hero: Schema.Attribute.Component<'shared.common-hero-without-image', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::corporate-emcee.corporate-emcee'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCorporateCorporate extends Struct.SingleTypeSchema {
  collectionName: 'corporates';
  info: {
    displayName: 'Corporate';
    pluralName: 'corporates';
    singularName: 'corporate';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    add_ons: Schema.Attribute.Component<'shared.what-we-do', false>;
    add_ons_note: Schema.Attribute.Component<'shared.quote', false>;
    band_format_section: Schema.Attribute.Component<
      'shared.band-format-section',
      false
    >;
    booking_process: Schema.Attribute.Component<
      'shared.booking-process-section',
      false
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    experience_section: Schema.Attribute.Component<
      'shared.experience-section',
      false
    >;
    hero: Schema.Attribute.Component<'shared.common-hero', false>;
    hero_highlights: Schema.Attribute.Component<'shared.text', true>;
    image_slider: Schema.Attribute.Component<'shared.image-only', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::corporate.corporate'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    rating_section: Schema.Attribute.Component<'shared.rating-section', false>;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    singer: Schema.Attribute.Component<'shared.surprise-singer-scetion', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    what_we_do: Schema.Attribute.Component<'shared.what-we-do', false>;
    what_we_offer: Schema.Attribute.Component<'shared.what-we-do', false>;
  };
}

export interface ApiCsrCsr extends Struct.SingleTypeSchema {
  collectionName: 'csrs';
  info: {
    displayName: 'CSR';
    pluralName: 'csrs';
    singularName: 'csr';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    afternoons: Schema.Attribute.Component<
      'shared.about-and-csr-second-component',
      false
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    hero: Schema.Attribute.Component<
      'shared.about-and-csr-first-component',
      false
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::csr.csr'> &
      Schema.Attribute.Private;
    performed_for: Schema.Attribute.Component<
      'shared.about-and-csr-partners',
      false
    >;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiCustomInstrumentalCustomInstrumental
  extends Struct.SingleTypeSchema {
  collectionName: 'custom_instrumentals';
  info: {
    displayName: 'Custom Instrumentals';
    pluralName: 'custom-instrumentals';
    singularName: 'custom-instrumental';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    after_videos_note: Schema.Attribute.Component<'shared.centred-note', false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    hero: Schema.Attribute.Component<
      'shared.about-and-csr-first-component',
      false
    >;
    intro_note: Schema.Attribute.Component<'shared.centred-note', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::custom-instrumental.custom-instrumental'
    > &
      Schema.Attribute.Private;
    other_ensembles: Schema.Attribute.Component<'shared.band-format', false>;
    overview: Schema.Attribute.Component<'shared.band-overview', false>;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    video_section: Schema.Attribute.Component<'shared.video-section', false>;
  };
}

export interface ApiDjProfileDjProfile extends Struct.CollectionTypeSchema {
  collectionName: 'dj_profiles';
  info: {
    displayName: 'DJ Profile';
    pluralName: 'dj-profiles';
    singularName: 'dj-profile';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    also_consider: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    behind_the_music: Schema.Attribute.Text;
    card_image: Schema.Attribute.Media<'images'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    hero_image: Schema.Attribute.Media<'images'>;
    insta_link: Schema.Attribute.String;
    live_set: Schema.Attribute.Relation<
      'oneToOne',
      'api::youtube-video.youtube-video'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::dj-profile.dj-profile'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    one_liner: Schema.Attribute.Text;
    order: Schema.Attribute.Integer;
    publishedAt: Schema.Attribute.DateTime;
    selected_appearances: Schema.Attribute.Media<'images', true>;
    slug: Schema.Attribute.UID<'name'> & Schema.Attribute.Required;
    soundcloud_link: Schema.Attribute.String;
    spotlight_image: Schema.Attribute.Media<'images'>;
    tier: Schema.Attribute.Enumeration<['Gold', 'Silver', 'Bronze']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Bronze'>;
    tiktok_link: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    youtube_link: Schema.Attribute.String;
  };
}

export interface ApiDjDj extends Struct.SingleTypeSchema {
  collectionName: 'djs';
  info: {
    displayName: 'DJ';
    pluralName: 'djs';
    singularName: 'dj';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    faq: Schema.Attribute.Component<'shared.faq-section', false>;
    hero: Schema.Attribute.Component<'shared.common-hero-without-image', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::dj.dj'> &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiEchoesOfUsEchoesOfUs extends Struct.SingleTypeSchema {
  collectionName: 'echoes_of_uses';
  info: {
    displayName: 'Echoes of Us';
    pluralName: 'echoes-of-uses';
    singularName: 'echoes-of-us';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    debut: Schema.Attribute.Component<'shared.concert-debut', false>;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    gallery: Schema.Attribute.Component<'shared.slider', false>;
    hero: Schema.Attribute.Component<'shared.page-banner', false>;
    intro: Schema.Attribute.Component<'shared.concert-story', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::echoes-of-us.echoes-of-us'
    > &
      Schema.Attribute.Private;
    next_link: Schema.Attribute.Component<'shared.concert-nav', false>;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    stage_photo: Schema.Attribute.Component<'shared.concert-stage', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    voices: Schema.Attribute.Component<'shared.concert-voices', false>;
    watch: Schema.Attribute.Component<'shared.experience-section', false>;
  };
}

export interface ApiEgaExperienceEgaExperience extends Struct.SingleTypeSchema {
  collectionName: 'ega_experiences';
  info: {
    displayName: 'EGA Experience';
    pluralName: 'ega-experiences';
    singularName: 'ega-experience';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    detail: Schema.Attribute.Component<'shared.concert-detail', false>;
    gallery: Schema.Attribute.Component<'shared.slider', false>;
    hero: Schema.Attribute.Component<'shared.page-banner', false>;
    intro: Schema.Attribute.Component<'shared.concert-story', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::ega-experience.ega-experience'
    > &
      Schema.Attribute.Private;
    next_link: Schema.Attribute.Component<'shared.concert-nav', false>;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    upcoming: Schema.Attribute.Component<'shared.concert-upcoming', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiEmceeEmcee extends Struct.CollectionTypeSchema {
  collectionName: 'emcees';
  info: {
    displayName: 'Emcee';
    pluralName: 'emcees';
    singularName: 'emcee';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    band_line: Schema.Attribute.String;
    corporate: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    corporate_order: Schema.Attribute.Integer;
    corporate_profile: Schema.Attribute.Component<
      'shared.emcee-role-profile',
      false
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    grade: Schema.Attribute.Enumeration<['Premium', 'Standard']>;
    image: Schema.Attribute.Media<'images'>;
    kind: Schema.Attribute.Enumeration<['Singer-Emcee', 'Dedicated']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Dedicated'>;
    language: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::emcee.emcee'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer;
    publishedAt: Schema.Attribute.DateTime;
    singer: Schema.Attribute.Relation<'oneToOne', 'api::singer.singer'>;
    slug: Schema.Attribute.UID<'name'> & Schema.Attribute.Required;
    tier: Schema.Attribute.Enumeration<['Gold', 'Silver', 'Bronze']>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    wedding: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    wedding_profile: Schema.Attribute.Component<
      'shared.emcee-role-profile',
      false
    >;
  };
}

export interface ApiGlobalGlobal extends Struct.SingleTypeSchema {
  collectionName: 'globals';
  info: {
    description: 'Define global settings';
    displayName: 'Global';
    pluralName: 'globals';
    singularName: 'global';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    defaultSeo: Schema.Attribute.Component<'shared.seo', false>;
    favicon: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::global.global'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    siteDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    siteName: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiHomeHome extends Struct.SingleTypeSchema {
  collectionName: 'homes';
  info: {
    displayName: 'Home';
    pluralName: 'homes';
    singularName: 'home';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    exclusive_singer_section: Schema.Attribute.Component<
      'shared.wedding-perk-section',
      false
    >;
    hero: Schema.Attribute.Component<'shared.hero', false>;
    lineups_images: Schema.Attribute.Component<'shared.image-only', true>;
    lineups_text: Schema.Attribute.Component<
      'shared.wedding-perk-section',
      false
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::home.home'> &
      Schema.Attribute.Private;
    occasion: Schema.Attribute.Component<'shared.occasion', false>;
    publishedAt: Schema.Attribute.DateTime;
    rating_section: Schema.Attribute.Component<'shared.rating-section', false>;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    singer_list: Schema.Attribute.Component<
      'shared.singers-with-category',
      true
    >;
    slider: Schema.Attribute.Component<'shared.slider', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    video: Schema.Attribute.Component<'shared.youtube-with-cover', false>;
  };
}

export interface ApiInstrumentalistInstrumentalist
  extends Struct.CollectionTypeSchema {
  collectionName: 'instrumentalists';
  info: {
    displayName: 'Instrumentalist';
    pluralName: 'instrumentalists';
    singularName: 'instrumentalist';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    band_line: Schema.Attribute.String;
    card_image: Schema.Attribute.Media<'images'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    instruments: Schema.Attribute.Component<
      'shared.instrumentalist-instrument',
      true
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::instrumentalist.instrumentalist'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    one_liner: Schema.Attribute.String;
    portrait: Schema.Attribute.Media<'images'>;
    premium: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    publishedAt: Schema.Attribute.DateTime;
    reels: Schema.Attribute.Component<'shared.youtube-with-cover', true>;
    slug: Schema.Attribute.UID<'name'> & Schema.Attribute.Required;
    soloist: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    youtube_videos: Schema.Attribute.Relation<
      'oneToMany',
      'api::youtube-video.youtube-video'
    >;
  };
}

export interface ApiInstrumentalistsPageInstrumentalistsPage
  extends Struct.SingleTypeSchema {
  collectionName: 'instrumentalists_pages';
  info: {
    displayName: 'Instrumentalists Page';
    pluralName: 'instrumentalists-pages';
    singularName: 'instrumentalists-page';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    browse_title: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    ensemble_note: Schema.Attribute.Component<
      'shared.instrumentalist-ensemble-note',
      false
    >;
    faq: Schema.Attribute.Component<'shared.faq-section', false>;
    hero: Schema.Attribute.Component<'shared.common-hero-without-image', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::instrumentalists-page.instrumentalists-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    soloists_section: Schema.Attribute.Component<
      'shared.section-heading',
      false
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiJazzBandJazzBand extends Struct.SingleTypeSchema {
  collectionName: 'jazz_bands';
  info: {
    displayName: 'Jazz Band';
    pluralName: 'jazz-bands';
    singularName: 'jazz-band';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    hero: Schema.Attribute.Component<
      'shared.about-and-csr-first-component',
      false
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::jazz-band.jazz-band'
    > &
      Schema.Attribute.Private;
    other_ensembles: Schema.Attribute.Component<'shared.band-format', false>;
    overview: Schema.Attribute.Component<'shared.band-overview', false>;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    video_section: Schema.Attribute.Component<'shared.video-section', false>;
  };
}

export interface ApiMagicianMagician extends Struct.CollectionTypeSchema {
  collectionName: 'magicians';
  info: {
    displayName: 'Magician';
    pluralName: 'magicians';
    singularName: 'magician';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    band_line: Schema.Attribute.String;
    bio: Schema.Attribute.Text;
    blurb: Schema.Attribute.Text;
    card_image: Schema.Attribute.Media<'images'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    format: Schema.Attribute.String;
    hero_texture: Schema.Attribute.Media<'images'>;
    lead: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::magician.magician'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    options: Schema.Attribute.Component<'shared.magician-option', true>;
    order: Schema.Attribute.Integer;
    portrait: Schema.Attribute.Media<'images'>;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<'name'> & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    videos: Schema.Attribute.Relation<
      'oneToMany',
      'api::youtube-video.youtube-video'
    >;
  };
}

export interface ApiPartnerCategoryPartnerCategory
  extends Struct.CollectionTypeSchema {
  collectionName: 'partner_categories';
  info: {
    displayName: 'Partner Category';
    pluralName: 'partner-categories';
    singularName: 'partner-category';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::partner-category.partner-category'
    > &
      Schema.Attribute.Private;
    logo: Schema.Attribute.Media<'images'>;
    order: Schema.Attribute.Integer;
    partners: Schema.Attribute.Relation<'oneToMany', 'api::partner.partner'>;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPartnerPartner extends Struct.CollectionTypeSchema {
  collectionName: 'partners';
  info: {
    displayName: 'Partner';
    pluralName: 'partners';
    singularName: 'partner';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    category: Schema.Attribute.Relation<
      'manyToOne',
      'api::partner-category.partner-category'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    link: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::partner.partner'
    > &
      Schema.Attribute.Private;
    logo: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    offer: Schema.Attribute.String;
    order: Schema.Attribute.Integer;
    publishedAt: Schema.Attribute.DateTime;
    terms: Schema.Attribute.Text;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    voucher_headline: Schema.Attribute.String;
  };
}

export interface ApiPartnersPagePartnersPage extends Struct.SingleTypeSchema {
  collectionName: 'partners_pages';
  info: {
    displayName: 'Partners Page';
    pluralName: 'partners-pages';
    singularName: 'partners-page';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    hero: Schema.Attribute.Component<'shared.common-hero-without-image', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::partners-page.partners-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPercussionEnsemblePercussionEnsemble
  extends Struct.SingleTypeSchema {
  collectionName: 'percussion_ensembles';
  info: {
    displayName: 'Percussion Ensemble';
    pluralName: 'percussion-ensembles';
    singularName: 'percussion-ensemble';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    hero: Schema.Attribute.Component<
      'shared.about-and-csr-first-component',
      false
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::percussion-ensemble.percussion-ensemble'
    > &
      Schema.Attribute.Private;
    other_ensembles: Schema.Attribute.Component<'shared.band-format', false>;
    overview: Schema.Attribute.Component<'shared.band-overview', false>;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    video_section: Schema.Attribute.Component<'shared.video-section', false>;
  };
}

export interface ApiPopOrchestraPopOrchestra extends Struct.SingleTypeSchema {
  collectionName: 'pop_orchestras';
  info: {
    displayName: 'Pop Orchestra';
    pluralName: 'pop-orchestras';
    singularName: 'pop-orchestra';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    formats: Schema.Attribute.Component<'shared.ensemble-format', true>;
    grandeur_image: Schema.Attribute.Component<'shared.slider', false>;
    grandeur_strip: Schema.Attribute.Component<'shared.text', false>;
    hero: Schema.Attribute.Component<'shared.ensemble-intro', false>;
    image_slider: Schema.Attribute.Component<'shared.slider', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::pop-orchestra.pop-orchestra'
    > &
      Schema.Attribute.Private;
    other_ensembles: Schema.Attribute.Component<'shared.band-format', false>;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    singer: Schema.Attribute.Component<'shared.surprise-singer-scetion', false>;
    testimonials: Schema.Attribute.Component<
      'shared.testimonial-section',
      false
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPrivacyPolicyPrivacyPolicy extends Struct.SingleTypeSchema {
  collectionName: 'privacy_policies';
  info: {
    displayName: 'Privacy Policy';
    pluralName: 'privacy-policies';
    singularName: 'privacy-policy';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    body: Schema.Attribute.RichText;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    last_updated: Schema.Attribute.Date;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::privacy-policy.privacy-policy'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPrivatePartyPrivateParty extends Struct.SingleTypeSchema {
  collectionName: 'private_parties';
  info: {
    displayName: 'Private Party';
    pluralName: 'private-parties';
    singularName: 'private-party';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    band_format_section: Schema.Attribute.Component<
      'shared.band-format-section',
      false
    >;
    booking_process: Schema.Attribute.Component<
      'shared.booking-process-section',
      false
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    experience_section: Schema.Attribute.Component<
      'shared.experience-section',
      false
    >;
    hero: Schema.Attribute.Component<'shared.common-hero', false>;
    image_slider: Schema.Attribute.Component<'shared.image-only', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::private-party.private-party'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    rating_section: Schema.Attribute.Component<'shared.rating-section', false>;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    services_note: Schema.Attribute.Component<'shared.quote', false>;
    singer: Schema.Attribute.Component<'shared.surprise-singer-scetion', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    what_we_do: Schema.Attribute.Component<'shared.what-we-do', false>;
    what_we_offer: Schema.Attribute.Component<'shared.what-we-do', false>;
  };
}

export interface ApiSignatureBandSignatureBand extends Struct.SingleTypeSchema {
  collectionName: 'signature_bands';
  info: {
    displayName: 'Signature Band';
    pluralName: 'signature-bands';
    singularName: 'signature-band';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    band_types: Schema.Attribute.Component<'shared.band-format', true>;
    beyond_section: Schema.Attribute.Component<'shared.common-hero', false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    hero: Schema.Attribute.Component<
      'shared.about-and-csr-first-component',
      false
    >;
    image_slider: Schema.Attribute.Component<'shared.slider', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::signature-band.signature-band'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSingerPageSingerPage extends Struct.SingleTypeSchema {
  collectionName: 'singer_pages';
  info: {
    displayName: 'Singers Page';
    pluralName: 'singer-pages';
    singularName: 'singer-page';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    hero: Schema.Attribute.Component<'shared.common-hero-without-image', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::singer-page.singer-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    search_suggestions: Schema.Attribute.Component<'shared.text', true>;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSingerSinger extends Struct.CollectionTypeSchema {
  collectionName: 'singers';
  info: {
    displayName: 'Singer';
    pluralName: 'singers';
    singularName: 'singer';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    also_consider: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    band_line: Schema.Attribute.String;
    behind_the_music: Schema.Attribute.Text;
    category: Schema.Attribute.Enumeration<
      ['Exclusive Singers', 'Non-Exclusive Singers']
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    gender: Schema.Attribute.Enumeration<['Female', 'Male']>;
    hero_image: Schema.Attribute.Media<'images'>;
    highlights: Schema.Attribute.Component<'shared.singer-highlight', true>;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    in_concert_video: Schema.Attribute.Component<
      'shared.youtube-with-cover',
      true
    >;
    insta_link: Schema.Attribute.String;
    language: Schema.Attribute.String;
    local_name: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::singer.singer'
    > &
      Schema.Attribute.Private;
    note: Schema.Attribute.String;
    one_liner: Schema.Attribute.String;
    order: Schema.Attribute.Integer;
    portrait: Schema.Attribute.Media<'images'>;
    publishedAt: Schema.Attribute.DateTime;
    reels: Schema.Attribute.Component<'shared.singer-reel', true>;
    slug: Schema.Attribute.UID<'title'>;
    spotify_links: Schema.Attribute.Component<'shared.text', true>;
    spotlight_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    sub_category: Schema.Attribute.Enumeration<
      ['Star Prestige', 'Gold', 'Silver', 'Bronze', 'null']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'null'>;
    tiktok_link: Schema.Attribute.String;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    youtube_link: Schema.Attribute.String;
    youtube_videos: Schema.Attribute.Relation<
      'manyToMany',
      'api::youtube-video.youtube-video'
    >;
  };
}

export interface ApiSoloCategorySoloCategory
  extends Struct.CollectionTypeSchema {
  collectionName: 'solo_categories';
  info: {
    displayName: 'Solo Category';
    pluralName: 'solo-categories';
    singularName: 'solo-category';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    blurb: Schema.Attribute.Text;
    breadcrumb_label: Schema.Attribute.String;
    browse_title: Schema.Attribute.String;
    card_image: Schema.Attribute.Media<'images'>;
    category: Schema.Attribute.Enumeration<
      ['strings', 'saxophone', 'flute-dizi', 'piano', 'harp']
    > &
      Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::solo-category.solo-category'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    order: Schema.Attribute.Integer;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    video_groups: Schema.Attribute.Component<'shared.video-group', true>;
  };
}

export interface ApiSpecialActSpecialAct extends Struct.SingleTypeSchema {
  collectionName: 'special_acts';
  info: {
    displayName: 'Special Act';
    pluralName: 'special-acts';
    singularName: 'special-act';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    circus_section: Schema.Attribute.Component<
      'shared.common-hero-without-image',
      false
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    hero: Schema.Attribute.Component<'shared.common-hero-without-image', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::special-act.special-act'
    > &
      Schema.Attribute.Private;
    magician_page: Schema.Attribute.Component<'shared.magician-page', false>;
    magicians_section: Schema.Attribute.Component<
      'shared.common-hero-without-image',
      false
    >;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSpecialtyEnsembleSpecialtyEnsemble
  extends Struct.SingleTypeSchema {
  collectionName: 'specialty_ensembles';
  info: {
    displayName: 'Specialty Ensemble';
    pluralName: 'specialty-ensembles';
    singularName: 'specialty-ensemble';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    beyond_section: Schema.Attribute.Component<'shared.common-hero', false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    ensemble_section: Schema.Attribute.Component<'shared.band-format', false>;
    featured_ensemble: Schema.Attribute.Component<
      'shared.featured-ensemble',
      false
    >;
    hero: Schema.Attribute.Component<
      'shared.about-and-csr-first-component',
      false
    >;
    image_slider: Schema.Attribute.Component<'shared.slider', false>;
    intro_section: Schema.Attribute.Component<'shared.section-heading', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::specialty-ensemble.specialty-ensemble'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiStringQuartetStringQuartet extends Struct.SingleTypeSchema {
  collectionName: 'string_quartets';
  info: {
    displayName: 'String Quartet';
    pluralName: 'string-quartets';
    singularName: 'string-quartet';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    hero: Schema.Attribute.Component<'shared.page-banner', false>;
    image_slider: Schema.Attribute.Component<'shared.slider', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::string-quartet.string-quartet'
    > &
      Schema.Attribute.Private;
    other_ensembles: Schema.Attribute.Component<'shared.band-format', false>;
    overview: Schema.Attribute.Component<'shared.band-section', false>;
    publishedAt: Schema.Attribute.DateTime;
    repertoire: Schema.Attribute.Component<'shared.repertoire-section', false>;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    story_section: Schema.Attribute.Component<'shared.story-banner', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiTermsOfServiceTermsOfService
  extends Struct.SingleTypeSchema {
  collectionName: 'terms_of_services';
  info: {
    displayName: 'Terms of Service';
    pluralName: 'terms-of-services';
    singularName: 'terms-of-service';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    body: Schema.Attribute.RichText;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    last_updated: Schema.Attribute.Date;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::terms-of-service.terms-of-service'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiTestimonialTestimonial extends Struct.CollectionTypeSchema {
  collectionName: 'testimonials';
  info: {
    description: 'One review on the Testimonials page (tab = occasion).';
    displayName: 'Testimonial';
    pluralName: 'testimonials';
    singularName: 'testimonial';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    avatar: Schema.Attribute.Media<'images'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    from_google: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::testimonial.testimonial'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    occasion: Schema.Attribute.Enumeration<
      ['Weddings', 'Corporate', 'Private Parties']
    >;
    publishedAt: Schema.Attribute.DateTime;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
    rating: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<5>;
    review_date: Schema.Attribute.Date;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiTestimonialsPageTestimonialsPage
  extends Struct.SingleTypeSchema {
  collectionName: 'testimonials_pages';
  info: {
    displayName: 'Testimonials Page';
    pluralName: 'testimonials-pages';
    singularName: 'testimonials-page';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    hero: Schema.Attribute.Component<'shared.common-hero-without-image', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::testimonials-page.testimonials-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    review_widgets: Schema.Attribute.Component<'shared.review-widget', true>;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiVideoPageVideoPage extends Struct.SingleTypeSchema {
  collectionName: 'video_pages';
  info: {
    displayName: 'Video Page';
    pluralName: 'video-pages';
    singularName: 'video-page';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    ambiences: Schema.Attribute.Component<'shared.video-filter-option', true>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    hero: Schema.Attribute.Component<'shared.common-hero-without-image', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::video-page.video-page'
    > &
      Schema.Attribute.Private;
    popular_singers: Schema.Attribute.Component<'shared.text', true>;
    popular_venues: Schema.Attribute.Component<'shared.text', true>;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiWeddingEmceeWeddingEmcee extends Struct.SingleTypeSchema {
  collectionName: 'wedding_emcees';
  info: {
    displayName: 'Wedding Emcee';
    pluralName: 'wedding-emcees';
    singularName: 'wedding-emcee';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    faq: Schema.Attribute.Component<'shared.faq-section', false>;
    feature_image: Schema.Attribute.Component<'shared.feature-image', false>;
    hero: Schema.Attribute.Component<'shared.common-hero-without-image', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::wedding-emcee.wedding-emcee'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiWeddingWedding extends Struct.SingleTypeSchema {
  collectionName: 'weddings';
  info: {
    displayName: 'Wedding';
    pluralName: 'weddings';
    singularName: 'wedding';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    band_format_section: Schema.Attribute.Component<
      'shared.band-format-section',
      false
    >;
    booking_process: Schema.Attribute.Component<
      'shared.booking-process-section',
      false
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    experience: Schema.Attribute.Component<'shared.experience-section', false>;
    faq: Schema.Attribute.Component<'shared.faq-section', false>;
    hero: Schema.Attribute.Component<'shared.common-hero', false>;
    how_band_fits: Schema.Attribute.Component<'shared.tiles-section', false>;
    image_slider: Schema.Attribute.Component<'shared.image-only', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::wedding.wedding'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    rating_section: Schema.Attribute.Component<'shared.rating-section', false>;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    singer: Schema.Attribute.Component<'shared.surprise-singer-scetion', false>;
    timeline_box: Schema.Attribute.Component<'shared.timeline-section', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    wedding_perks: Schema.Attribute.Component<
      'shared.wedding-perk-section',
      false
    >;
  };
}

export interface ApiWorshipBandWorshipBand extends Struct.SingleTypeSchema {
  collectionName: 'worship_bands';
  info: {
    displayName: 'Worship Band';
    pluralName: 'worship-bands';
    singularName: 'worship-band';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    after_videos_note: Schema.Attribute.Component<'shared.centred-note', false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    enquiry: Schema.Attribute.Component<'shared.about-and-csr-enquiry', false>;
    hero: Schema.Attribute.Component<
      'shared.about-and-csr-first-component',
      false
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::worship-band.worship-band'
    > &
      Schema.Attribute.Private;
    other_ensembles: Schema.Attribute.Component<'shared.band-format', false>;
    overview: Schema.Attribute.Component<'shared.band-overview', false>;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    video_section: Schema.Attribute.Component<'shared.video-section', false>;
  };
}

export interface ApiYoutubeVideoYoutubeVideo
  extends Struct.CollectionTypeSchema {
  collectionName: 'youtube_videos';
  info: {
    displayName: 'Youtube Video';
    pluralName: 'youtube-videos';
    singularName: 'youtube-video';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    ambience: Schema.Attribute.Enumeration<['Intimate', 'Lively', 'Grand']>;
    artists: Schema.Attribute.Relation<'oneToMany', 'api::singer.singer'>;
    band_category: Schema.Attribute.Relation<
      'manyToOne',
      'api::band-category.band-category'
    >;
    band_type: Schema.Attribute.Relation<
      'manyToMany',
      'api::band-type.band-type'
    >;
    cover_if_any: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    duration: Schema.Attribute.String;
    highlight: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::youtube-video.youtube-video'
    > &
      Schema.Attribute.Private;
    location: Schema.Attribute.String;
    occasion: Schema.Attribute.String;
    other_artists: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    singers: Schema.Attribute.Relation<'manyToMany', 'api::singer.singer'>;
    slug: Schema.Attribute.UID<'title'>;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    video_link: Schema.Attribute.String;
  };
}

export interface PluginContentReleasesRelease
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_releases';
  info: {
    displayName: 'Release';
    pluralName: 'releases';
    singularName: 'release';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    actions: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release-action'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    releasedAt: Schema.Attribute.DateTime;
    scheduledAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<
      ['ready', 'blocked', 'failed', 'done', 'empty']
    > &
      Schema.Attribute.Required;
    timezone: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginContentReleasesReleaseAction
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_release_actions';
  info: {
    displayName: 'Release Action';
    pluralName: 'release-actions';
    singularName: 'release-action';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentType: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    entryDocumentId: Schema.Attribute.String;
    isEntryValid: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release-action'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    release: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::content-releases.release'
    >;
    type: Schema.Attribute.Enumeration<['publish', 'unpublish']> &
      Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginI18NLocale extends Struct.CollectionTypeSchema {
  collectionName: 'i18n_locale';
  info: {
    collectionName: 'locales';
    description: '';
    displayName: 'Locale';
    pluralName: 'locales';
    singularName: 'locale';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String & Schema.Attribute.Unique;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::i18n.locale'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflow
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_workflows';
  info: {
    description: '';
    displayName: 'Workflow';
    name: 'Workflow';
    pluralName: 'workflows';
    singularName: 'workflow';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentTypes: Schema.Attribute.JSON &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'[]'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    stageRequiredToPublish: Schema.Attribute.Relation<
      'oneToOne',
      'plugin::review-workflows.workflow-stage'
    >;
    stages: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow-stage'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflowStage
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_workflows_stages';
  info: {
    description: '';
    displayName: 'Stages';
    name: 'Workflow Stage';
    pluralName: 'workflow-stages';
    singularName: 'workflow-stage';
  };
  options: {
    draftAndPublish: false;
    version: '1.1.0';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    color: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#4945FF'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow-stage'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    permissions: Schema.Attribute.Relation<'manyToMany', 'admin::permission'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    workflow: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::review-workflows.workflow'
    >;
  };
}

export interface PluginUploadFile extends Struct.CollectionTypeSchema {
  collectionName: 'files';
  info: {
    description: '';
    displayName: 'File';
    pluralName: 'files';
    singularName: 'file';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    alternativeText: Schema.Attribute.Text;
    caption: Schema.Attribute.Text;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ext: Schema.Attribute.String;
    focalPoint: Schema.Attribute.JSON;
    folder: Schema.Attribute.Relation<'manyToOne', 'plugin::upload.folder'> &
      Schema.Attribute.Private;
    folderPath: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    formats: Schema.Attribute.JSON;
    hash: Schema.Attribute.String & Schema.Attribute.Required;
    height: Schema.Attribute.Integer;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::upload.file'
    > &
      Schema.Attribute.Private;
    mime: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    previewUrl: Schema.Attribute.Text;
    provider: Schema.Attribute.String & Schema.Attribute.Required;
    provider_metadata: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    related: Schema.Attribute.Relation<'morphToMany'>;
    size: Schema.Attribute.Decimal & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.Text & Schema.Attribute.Required;
    width: Schema.Attribute.Integer;
  };
}

export interface PluginUploadFolder extends Struct.CollectionTypeSchema {
  collectionName: 'upload_folders';
  info: {
    displayName: 'Folder';
    pluralName: 'folders';
    singularName: 'folder';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    children: Schema.Attribute.Relation<'oneToMany', 'plugin::upload.folder'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    files: Schema.Attribute.Relation<'oneToMany', 'plugin::upload.file'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::upload.folder'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    parent: Schema.Attribute.Relation<'manyToOne', 'plugin::upload.folder'>;
    path: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    pathId: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsPermission
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsRole
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'role';
    pluralName: 'roles';
    singularName: 'role';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.role'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.String & Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    >;
  };
}

export interface PluginUsersPermissionsUser
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'user';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
    timestamps: true;
  };
  attributes: {
    blocked: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    confirmationToken: Schema.Attribute.String & Schema.Attribute.Private;
    confirmed: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    > &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    provider: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    role: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ContentTypeSchemas {
      'admin::api-token': AdminApiToken;
      'admin::api-token-permission': AdminApiTokenPermission;
      'admin::permission': AdminPermission;
      'admin::role': AdminRole;
      'admin::session': AdminSession;
      'admin::transfer-token': AdminTransferToken;
      'admin::transfer-token-permission': AdminTransferTokenPermission;
      'admin::user': AdminUser;
      'api::about.about': ApiAboutAbout;
      'api::article.article': ApiArticleArticle;
      'api::author.author': ApiAuthorAuthor;
      'api::band-category.band-category': ApiBandCategoryBandCategory;
      'api::band-type.band-type': ApiBandTypeBandType;
      'api::category.category': ApiCategoryCategory;
      'api::circus-act.circus-act': ApiCircusActCircusAct;
      'api::circus-acts-page.circus-acts-page': ApiCircusActsPageCircusActsPage;
      'api::concerts-page.concerts-page': ApiConcertsPageConcertsPage;
      'api::corporate-emcee.corporate-emcee': ApiCorporateEmceeCorporateEmcee;
      'api::corporate.corporate': ApiCorporateCorporate;
      'api::csr.csr': ApiCsrCsr;
      'api::custom-instrumental.custom-instrumental': ApiCustomInstrumentalCustomInstrumental;
      'api::dj-profile.dj-profile': ApiDjProfileDjProfile;
      'api::dj.dj': ApiDjDj;
      'api::echoes-of-us.echoes-of-us': ApiEchoesOfUsEchoesOfUs;
      'api::ega-experience.ega-experience': ApiEgaExperienceEgaExperience;
      'api::emcee.emcee': ApiEmceeEmcee;
      'api::global.global': ApiGlobalGlobal;
      'api::home.home': ApiHomeHome;
      'api::instrumentalist.instrumentalist': ApiInstrumentalistInstrumentalist;
      'api::instrumentalists-page.instrumentalists-page': ApiInstrumentalistsPageInstrumentalistsPage;
      'api::jazz-band.jazz-band': ApiJazzBandJazzBand;
      'api::magician.magician': ApiMagicianMagician;
      'api::partner-category.partner-category': ApiPartnerCategoryPartnerCategory;
      'api::partner.partner': ApiPartnerPartner;
      'api::partners-page.partners-page': ApiPartnersPagePartnersPage;
      'api::percussion-ensemble.percussion-ensemble': ApiPercussionEnsemblePercussionEnsemble;
      'api::pop-orchestra.pop-orchestra': ApiPopOrchestraPopOrchestra;
      'api::privacy-policy.privacy-policy': ApiPrivacyPolicyPrivacyPolicy;
      'api::private-party.private-party': ApiPrivatePartyPrivateParty;
      'api::signature-band.signature-band': ApiSignatureBandSignatureBand;
      'api::singer-page.singer-page': ApiSingerPageSingerPage;
      'api::singer.singer': ApiSingerSinger;
      'api::solo-category.solo-category': ApiSoloCategorySoloCategory;
      'api::special-act.special-act': ApiSpecialActSpecialAct;
      'api::specialty-ensemble.specialty-ensemble': ApiSpecialtyEnsembleSpecialtyEnsemble;
      'api::string-quartet.string-quartet': ApiStringQuartetStringQuartet;
      'api::terms-of-service.terms-of-service': ApiTermsOfServiceTermsOfService;
      'api::testimonial.testimonial': ApiTestimonialTestimonial;
      'api::testimonials-page.testimonials-page': ApiTestimonialsPageTestimonialsPage;
      'api::video-page.video-page': ApiVideoPageVideoPage;
      'api::wedding-emcee.wedding-emcee': ApiWeddingEmceeWeddingEmcee;
      'api::wedding.wedding': ApiWeddingWedding;
      'api::worship-band.worship-band': ApiWorshipBandWorshipBand;
      'api::youtube-video.youtube-video': ApiYoutubeVideoYoutubeVideo;
      'plugin::content-releases.release': PluginContentReleasesRelease;
      'plugin::content-releases.release-action': PluginContentReleasesReleaseAction;
      'plugin::i18n.locale': PluginI18NLocale;
      'plugin::review-workflows.workflow': PluginReviewWorkflowsWorkflow;
      'plugin::review-workflows.workflow-stage': PluginReviewWorkflowsWorkflowStage;
      'plugin::upload.file': PluginUploadFile;
      'plugin::upload.folder': PluginUploadFolder;
      'plugin::users-permissions.permission': PluginUsersPermissionsPermission;
      'plugin::users-permissions.role': PluginUsersPermissionsRole;
      'plugin::users-permissions.user': PluginUsersPermissionsUser;
    }
  }
}
