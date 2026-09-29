<?php

namespace Marke\ThemelessBundle\Callback;

use Contao\DataContainer;

final class CssClassHelperAssetsCallback
{
    public static function onLoad(DataContainer|null $dc = null): void
    {
        $GLOBALS['TL_CSS'] ??= [];
        $GLOBALS['TL_JAVASCRIPT'] ??= [];

        $assets = [
            'css' => 'bundles/markethemeless/css/css-class-helper.css|static',
            'config' => 'bundles/markethemeless/js/css-class-helper.config.js|static',
            'logic' => 'bundles/markethemeless/js/css-class-helper.js|static',
        ];

        if (!in_array($assets['css'], $GLOBALS['TL_CSS'], true)) {
            $GLOBALS['TL_CSS'][] = $assets['css'];
        }

        foreach (['config', 'logic'] as $asset) {
            if (!in_array($assets[$asset], $GLOBALS['TL_JAVASCRIPT'], true)) {
                $GLOBALS['TL_JAVASCRIPT'][] = $assets[$asset];
            }
        }
    }
}
