import { ENVIRONMENT } from '@/environment';
import { oppgaverApi } from '@/redux-api/oppgaver/oppgaver';
import { behandlingerQuerySlice } from '@/redux-api/oppgaver/queries/behandling/behandling';
import type { ISaksnummerHosTrygderettenParams } from '@/types/oppgavebehandling/params';
import type { SetSaksnummerHosTrResponse } from '@/types/oppgavebehandling/response';

const setRegistreringshjemlerMutationSlice = oppgaverApi.injectEndpoints({
  overrideExisting: ENVIRONMENT.isLocal,
  endpoints: (builder) => ({
    setSaksnummerHosTrygderetten: builder.mutation<SetSaksnummerHosTrResponse, ISaksnummerHosTrygderettenParams>({
      query: ({ oppgaveId, ...body }) => ({
        url: `/kabal-api/behandlinger/${oppgaveId}/trygderettensaksnummer`,
        method: 'PUT',
        body,
      }),
      onQueryStarted: async ({ oppgaveId, trygderettenSaksnummer }, { queryFulfilled, dispatch }) => {
        const patchResult = dispatch(
          behandlingerQuerySlice.util.updateQueryData('getOppgavebehandling', oppgaveId, (draft) => {
            if ('trygderettenSaksnummer' in draft) {
              draft.trygderettenSaksnummer = trygderettenSaksnummer;
            }
          }),
        );

        try {
          const { data } = await queryFulfilled;

          dispatch(
            behandlingerQuerySlice.util.updateQueryData('getOppgavebehandling', oppgaveId, (draft) => {
              draft.modified = data.modified;
            }),
          );
        } catch {
          patchResult.undo();
        }
      },
    }),
  }),
});

export const { useSetSaksnummerHosTrygderettenMutation } = setRegistreringshjemlerMutationSlice;
