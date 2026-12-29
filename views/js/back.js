/**
 * Click Tracker Module - Backend JavaScript
 *
 * @author    Ettore Stani
 * @copyright 2024 Ettore Stani
 * @license   AFL-3.0
 */

(function($) {
    'use strict';

    $(document).ready(function() {
        // Initialize select all checkbox
        initSelectAll();

        // Initialize tooltips
        initTooltips();

        // Initialize confirmations
        initConfirmations();
    });

    /**
     * Initialize select all checkbox functionality
     */
    function initSelectAll() {
        var $selectAll = $('#selectAll');
        var $checkboxes = $('.logCheckbox');

        if ($selectAll.length === 0) {
            return;
        }

        $selectAll.on('change', function() {
            var isChecked = $(this).prop('checked');
            $checkboxes.prop('checked', isChecked);
        });

        $checkboxes.on('change', function() {
            var allChecked = $checkboxes.length === $checkboxes.filter(':checked').length;
            $selectAll.prop('checked', allChecked);
        });
    }

    /**
     * Initialize Bootstrap tooltips
     */
    function initTooltips() {
        // Scoped to the module panels, not the whole back office page
        $('.clicktracker-logs-panel, .clicktracker-stats-wrapper')
            .find('[data-toggle="tooltip"], [title]')
            .tooltip();
    }

    /**
     * Stop a bulk action when no log is selected
     * @param {Event} e Click event
     * @returns {boolean} True if at least one log is selected
     */
    function requireSelection(e) {
        if ($('.logCheckbox:checked').length > 0) {
            return true;
        }

        e.preventDefault();
        alert((typeof et_clickTrackerTranslations !== 'undefined' && et_clickTrackerTranslations.noItemsSelected)
            ? et_clickTrackerTranslations.noItemsSelected
            : 'Please select at least one item.');

        return false;
    }

    /**
     * Initialize confirmation dialogs
     */
    function initConfirmations() {
        // Marking and restoring are reversible: a selection is required, no confirmation
        $('button[name="submitBulkSuspect"], button[name="submitBulkRestore"]').on('click', function(e) {
            return requireSelection(e);
        });

        // Bulk delete confirmation
        $('button[name="submitBulkDelete"]').on('click', function(e) {
            if (!requireSelection(e)) {
                return false;
            }

            var confirmMsg = (typeof et_clickTrackerTranslations !== 'undefined' && et_clickTrackerTranslations.confirmBulkDelete)
                ? et_clickTrackerTranslations.confirmBulkDelete
                : 'Are you sure you want to delete the selected items?';

            if (!confirm(confirmMsg)) {
                e.preventDefault();
                return false;
            }
        });
    }

})(jQuery);
