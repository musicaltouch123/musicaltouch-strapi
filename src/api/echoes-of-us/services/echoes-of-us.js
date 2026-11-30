'use strict';

/**
 * echoes-of-us service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::echoes-of-us.echoes-of-us');
