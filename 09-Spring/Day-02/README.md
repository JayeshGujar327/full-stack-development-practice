# Day 02 — Spring

## Exercise 1: Bean scope

**Task:** Compare Spring singleton and prototype object identity.

**Solution and logic:** Two singleton lookups return same instance; prototype lookups return new instances.

**Expected result:** true, false

## Exercise 2: Constructor injection with components

**Task:** Inject a repository into a service using a component scan.

**Solution and logic:** Spring discovers components and resolves the single constructor.

**Expected result:** Found: Java

## Run locally

From Day-02, run `mvn compile exec:java -Dexec.mainClass=practice.scope.ScopeDemo` and `mvn compile exec:java -Dexec.mainClass=practice.injection.ComponentDemo` using Java 17+ and Maven.

Try the exercises independently before reading the solution. Runtime verification is reported in the daily progress log.
