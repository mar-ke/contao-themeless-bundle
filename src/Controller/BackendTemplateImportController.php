<?php

declare(strict_types=1);

namespace Marke\ThemelessBundle\Controller;

use Contao\CoreBundle\Controller\AbstractBackendController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\AsController;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

use Symfony\Component\HttpFoundation\RedirectResponse;


#[Route(
    '%contao.backend.route_prefix%/import-template',
    name: 'import_template',
    defaults: ['_scope' => 'backend'],
)]
#[AsController]
final class BackendTemplateImportController extends AbstractBackendController
{
    private Connection $db;
    
    public function __construct(
        Connection $db
    ) { $this->db = $db; }
    
    
    private function importContentElement(
        array $content,
        int $articleID,
        ?int $parentId = null
    ): int {
    
        // Children sichern und NICHT in tl_content schreiben
        $children = $content['children'] ?? [];
        unset($content['children']);
    
    
        // ========================================
        // tstamp immer neu setzen
        // ========================================
    
        $content['tstamp'] = time();
    
    
        // ========================================
        // pid setzen
        // ========================================
    
        if ($parentId !== null) {
    
            // Das Element ist ein Child
            // → PID = ID des Parent-Elements
            $content['pid'] = $parentId;
    
        } elseif (($content['ptable'] ?? '') === 'tl_article') {
    
            // Element gehört direkt zum Artikel
            $content['pid'] = $articleID;
        }
    
    
        // ========================================
        // Element einfügen
        // ========================================
    
        $columns = array_keys($content);
        $values = array_values($content);
    
        $placeholders = implode(
            ',',
            array_fill(0, count($columns), '?')
        );
    
        $sql = sprintf(
            'INSERT INTO tl_content (%s) VALUES (%s)',
            implode(',', $columns),
            $placeholders
        );
    
        $this->db
            ->prepare($sql)
            ->execute($values);
    
    
        // ========================================
        // ID des neuen Elements
        // ========================================
    
        $newId = (int) $this->db->lastInsertId();
    
    
        // ========================================
        // Children importieren
        // ========================================
    
        foreach ($children as $child) {
    
            $this->importContentElement(
                $child,
                $articleID,
                $newId
            );
        }
    
    
        return $newId;
    }
    
    
    
    public function __invoke(): Response
    {
        $error = "";
        
        $articleID = (int) \Contao\Input::get('id');
        $importid = \Contao\Input::get('importid');
        $token = \Contao\Input::get('token');
        
        if ($articleID && $importid && $token) {
            
            $tokenManager = \Contao\System::getContainer()->get('contao.csrf.token_manager');
            
            if ($tokenManager->isTokenValid(
                new \Symfony\Component\Security\Csrf\CsrfToken('templateimport', $token)
            )) {
                
                // valide
                $contents = require __DIR__ . '/../Resources/importdata/sql/'.$importid.'.php';
                /*
                foreach ($contents as $content) {
                    $columns = array_keys($content);
                    $values = array_values($content);
                
                    $placeholders = implode(',', array_fill(0, count($columns), '?'));
                
                    $sql = sprintf(
                        'INSERT INTO tl_content (%s) VALUES (%s)',
                        implode(',', $columns),
                        $placeholders
                    );
                
                    $this->db->prepare($sql)->execute($values);
                }
                */
                foreach ($contents as $content) {
                    $this->importContentElement(
                        $content,
                        $articleID
                    );
                }
                
                // delete token
                $tokenManager->removeToken('templateimport');

                return new RedirectResponse(
                    $this->generateUrl('contao_backend', [
                        'do' => 'article',
                        'table' => 'tl_content',
                        'id' => 192,
                    ])
                );
                
            } else {
                
                // not valide
                $error = "Token (".$token.") ist nicht valide";

            }

        } else {
            
            // create token
            $token = \Contao\System::getContainer()
            ->get('contao.csrf.token_manager')
            ->getToken('templateimport')
            ->getValue();
            
        }

        $importData = require __DIR__ . '/../Resources/importdata/import-array.php';

        return $this->render(
            '@Contao_MarkeThemelessBundle/BackendTemplateImportControllerTemplate.html.twig',
            [
                'error' => $error,
                'title' => 'Vorlagen improtieren',
                'headline' => 'Vorlagen improtieren',
                'importdata' => $importData,
                'articleID' => $articleID,
                'token' => $token
            ],
        );
    }
}
