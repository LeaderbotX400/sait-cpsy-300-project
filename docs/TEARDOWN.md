# Teardown runbook (Phase 3, step 13)

Run in Cloud Shell (Bash) by the host, **only after the live presentation**.

```bash
RG=rg-cpsy300-project-eric
APP=fn-recipes-eric-7315
CA=ca-recipes-eric
LANGRES=lang-recipes-eric-7315
# 1 · AI Language: note its region, delete it, then purge it
#     (a deleted Language resource stays "soft-deleted" for 48 hours unless purged)
LANG_LOC=$(az cognitiveservices account show -g $RG -n $LANGRES --query location -o tsv)
az cognitiveservices account delete -g $RG -n $LANGRES
az cognitiveservices account purge -g $RG -n $LANGRES -l $LANG_LOC
# 2 · Bonus only: Key Vault - delete, then purge
az keyvault delete -n kv-eric-7315
az keyvault purge -n kv-eric-7315
az keyvault list-deleted -o table
# 3 · Everything else: the whole project resource group (5 to 15 minutes)
az group delete -n $RG --yes
# 4 · The proof (screenshot 9)
az group list -o table
az cognitiveservices account list-deleted -o table
```

What each command removes:

- `RG=… APP=… CA=… LANGRES=…`: removes nothing; sets the names the commands below use.
- `LANG_LOC=$(az cognitiveservices account show …)`: removes nothing; reads the Language resource's region, which the purge needs.
- `az cognitiveservices account delete`: deletes the AI Language resource `lang-recipes-eric-7315` (it becomes soft-deleted).
- `az cognitiveservices account purge`: permanently removes the soft-deleted Language resource, freeing its name and the subscription's one Free F0 slot.
- `az keyvault delete`: deletes the Key Vault `kv-eric-7315` that holds the GitHub client secret (it becomes soft-deleted).
- `az keyvault purge`: permanently removes the soft-deleted vault and the secret inside it.
- `az keyvault list-deleted`: removes nothing; proves no deleted vault is left waiting.
- `az group delete`: deletes the resource group and everything left in it: the container app and its environment, the container registry, the Function App and its plan, Cosmos DB, both storage accounts, the Event Grid system topic, Service Bus, the Log Analytics workspace, Application Insights and the deploy identity.
- `az group list`: removes nothing; proves `rg-cpsy300-project-eric` is gone.
- `az cognitiveservices account list-deleted`: removes nothing; proves no Language resource is left soft-deleted (the list must be empty).

Then, in GitHub: Settings → Developer settings → OAuth Apps → `cpsy300-eric-signin` → Delete application (screenshot 10). This removes the OAuth app and makes its client secret useless. Keep the repository.

Left on purpose (they cost nothing): `LogAnalyticsDefaultResources` and `DefaultResourceGroup-CCAN` (the Application Insights log workspace; its log lines expire after the 30-day retention).
