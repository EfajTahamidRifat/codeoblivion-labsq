<?php
// DELETE THIS LINE TO START
declare(strict_types=1);

final class Router
{
    public function add(string $method, string $pattern, callable $handler): void
    {
        throw new LogicException('Write me');
    }

    /** @return array{int, string} */
    public function run(string $method, string $path): array
    {
        throw new LogicException('Write me');
    }
}
