<?php
declare(strict_types=1);
require __DIR__ . '/Router.php';

function check(string $name, mixed $got, mixed $want): void {
    if ($got !== $want) {
        echo "FAILED: $name\n  got:  " . json_encode($got) . "\n  want: " . json_encode($want) . "\n";
        exit(1);
    }
    echo "ok: $name\n";
}

$r = new Router();
$r->add('GET', '/', fn(array $p) => 'home');
$r->add('GET', '/posts/{id}', fn(array $p) => 'post ' . $p['id']);
$r->add('DELETE', '/posts/{id}', fn(array $p) => 'gone ' . $p['id']);
$r->add('GET', '/users/{user}/posts/{post}', fn(array $p) => $p['user'] . '/' . $p['post']);
$r->add('GET', '/feed.xml', fn(array $p) => 'feed');

check('home', $r->run('GET', '/'), [200, 'home']);
check('parameter', $r->run('GET', '/posts/42'), [200, 'post 42']);
check('second method', $r->run('DELETE', '/posts/42'), [200, 'gone 42']);
check('two parameters', $r->run('GET', '/users/ana/posts/7'), [200, 'ana/7']);
check('decodes', $r->run('GET', '/posts/a%20b'), [200, 'post a b']);
check('query string', $r->run('GET', '/posts/42?page=2'), [200, 'post 42']);
check('not found', $r->run('GET', '/nope'), [404, 'Not found']);
check('slash does not match', $r->run('GET', '/posts/1/2'), [404, 'Not found']);
check('empty part does not match', $r->run('GET', '/posts/'), [404, 'Not found']);
check('wrong method', $r->run('POST', '/posts/42'), [405, 'Method not allowed']);
check('dot is plain text', $r->run('GET', '/feedXxml'), [404, 'Not found']);
echo "All checks passed\n";
