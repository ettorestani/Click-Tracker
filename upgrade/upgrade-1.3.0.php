<?php
/**
 * Click Tracker Module - Upgrade to 1.3.0
 *
 * Non-destructive and re-runnable: only adds two nullable columns. Existing clicks are not
 * changed and stay normal clicks (suspect_reason = NULL).
 *
 * @author    Ettore Stani
 * @copyright 2024 Ettore Stani
 * @license   https://opensource.org/licenses/AFL-3.0 Academic Free License 3.0 (AFL-3.0)
 */

if (!defined('_PS_VERSION_')) {
    exit;
}

/**
 * @param ClickTracker $module
 * @return bool
 */
function upgrade_module_1_3_0($module)
{
    $db = Db::getInstance();
    $table = _DB_PREFIX_ . 'clicktracker_log';

    $columns = array();
    foreach ((array) $db->executeS('SHOW COLUMNS FROM `' . $table . '`') as $column) {
        $columns[$column['Field']] = true;
    }

    $newColumns = array(
        'browser' => 'VARCHAR(64) NULL DEFAULT NULL AFTER `device`',
        'suspect_reason' => 'VARCHAR(20) NULL DEFAULT NULL AFTER `browser`',
    );

    foreach ($newColumns as $name => $definition) {
        if (!isset($columns[$name]) && !$db->execute('ALTER TABLE `' . $table . '` ADD `' . $name . '` ' . $definition)) {
            return false;
        }
    }

    // With CCC enabled the theme keeps serving the combined file with the old tracker.js:
    // its name depends on the file list, not on the content
    Media::clearCache();

    // Written last (global, also on multistore): new columns are written only once this is set
    return Configuration::updateGlobalValue('CLICKTRACKER_SCHEMA_VERSION', '1.3.0');
}
