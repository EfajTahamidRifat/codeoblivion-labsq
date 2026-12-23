public class BankTest {
    static int passed = 0;

    interface Step { void run(); }

    static void check(String name, boolean ok) {
        if (!ok) { System.out.println("FAILED: " + name); System.exit(1); }
        System.out.println("ok: " + name); passed++;
    }

    static void fails(String name, Class<? extends Exception> type, Step s) {
        try { s.run(); } catch (Exception e) { check(name, type.isInstance(e)); return; }
        check(name, false);
    }

    public static void main(String[] args) {
        Class<IllegalArgumentException> arg = IllegalArgumentException.class;
        Class<IllegalStateException> state = IllegalStateException.class;
        Bank b = new Bank();
        b.open("a"); b.open("b");
        check("starts at zero", b.balance("a") == 0);
        b.deposit("a", 1010); b.deposit("a", 20);
        check("money is exact", b.balance("a") == 1030);
        b.withdraw("a", 30);
        check("withdraw", b.balance("a") == 1000);
        b.transfer("a", "b", 400);
        check("transfer", b.balance("a") == 600 && b.balance("b") == 400);
        fails("no overdraft", state, () -> b.withdraw("a", 601));
        fails("no overdraft in transfer", state, () -> b.transfer("a", "b", 601));
        fails("zero amount", arg, () -> b.deposit("a", 0));
        fails("negative transfer", arg, () -> b.transfer("a", "b", -5));
        fails("transfer to nobody", arg, () -> b.transfer("a", "x", 5));
        fails("same name twice", arg, () -> b.open("a"));
        fails("unknown balance", arg, () -> b.balance("x"));
        check("failed steps changed nothing", b.balance("a") == 600 && b.balance("b") == 400);
        b.withdraw("a", 600);
        check("can empty an account", b.balance("a") == 0);
        System.out.println(passed + " checks passed");
    }
}
