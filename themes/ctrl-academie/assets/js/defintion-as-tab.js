window.ctrl_academie = window.ctrl_academie || {};

window.ctrl_academie.DefinitionAsTab = function () {
    var blocksDefinitionAsTab = document.querySelectorAll('.block-class-definition-as-tab');

    if (blocksDefinitionAsTab) {
        blocksDefinitionAsTab.forEach((block) => {
            var details = block.querySelectorAll('details');
            if (details) {
                // Close
                details.forEach((detail) => {
                    detail.addEventListener('toggle', function () {
                        if (detail.open) {
                            details.forEach((otherDetail) => {
                                if (otherDetail !== detail && otherDetail.open) {
                                    otherDetail.querySelector('summary').click()
                                }
                            });
                        }
                    });
                })

                // Open first definition at init
                setTimeout(() => {
                    details[0].querySelector('summary').click()
                }, 100)
            }
        })
    }
};
