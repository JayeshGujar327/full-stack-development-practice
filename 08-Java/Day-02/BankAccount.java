public class BankAccount {
    private int balance;
    public BankAccount(int initialBalance) {
        if (initialBalance < 0) throw new IllegalArgumentException("Negative balance");
        balance = initialBalance;
    }
    public void deposit(int amount) {
        if (amount <= 0) throw new IllegalArgumentException("Deposit must be positive");
        balance = Math.addExact(balance, amount);
    }
    public int getBalance() { return balance; }
    public static void main(String[] args) {
        BankAccount account = new BankAccount(1000);
        account.deposit(500);
        System.out.println("Balance: " + account.getBalance());
    }
}
