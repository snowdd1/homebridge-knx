/* jshint esversion: 6, strict: true, node: true */
'use strict';

const test = require('node:test');
const assert = require('node:assert');

const hap = require('@homebridge/hap-nodejs');
const CustomServiceAPI = require('../lib/customServiceAPI.js');

/*
 * getGlobalValue() lets an add-in read a characteristic of another device. For a
 * service on the Default handler it used Characteristic.getValue(), which is
 * callback-based on Homebridge 1.x (returned undefined) and does not exist on the
 * HAP-NodeJS that Homebridge 2.x bundles (TypeError). It must return the cached value.
 */
test('getGlobalValue() returns the value of a Default-handler characteristic', () => {
	const on = new hap.Characteristic.On();
	on.updateValue(true);
	const globs = {
		devices: [{
			name: 'Light',
			services: [{
				name: 'Bulb',
				handler: 'Default',
				myCharacteristics: [{ name: 'On', getHomekitCharacteristic: () => on }]
			}]
		}],
		log: () => {}
	};
	const api = Object.create(CustomServiceAPI.prototype);
	api.serviceKNX = { globs };

	assert.strictEqual(api.getGlobalValue('Light', 'Bulb', 'On'), true);
});
